// =============================================================================
// Edge Function: team-game-push
// -----------------------------------------------------------------------------
// O app de quem chamou a roleta da equipe chama quando ela termina de girar.
// Manda para cada participante o desafio dele ("Fulano sorteou para você: 5 km
// no pace 4'00"/km"); tocar na notificação abre a roleta no app.
// Com kind "result", avisa quem jogou que a roleta terminou (RPC
// team_game_result_targets: só quem jogou pede, uma vez por roleta).
//
// Seguranca: verify_jwt ligado. A RPC team_game_push_targets roda com o JWT de
// quem chamou: só quem chamou a roleta pede, uma vez, até 30 min depois.
// A service_role só é usada para apagar tokens que a Expo diz não existirem.
//
// Deploy:  supabase functions deploy team-game-push
// Secret opcional: EXPO_ACCESS_TOKEN (se o "push security" da Expo estiver ligado)
// =============================================================================

import { createClient } from "npm:@supabase/supabase-js@2";

import { fmtPace, gameResultText, gameStartText, localeOf } from "../_shared/pushText.ts";

interface Recipient {
  userId: string;
  token: string;
  // Língua do colega e o que a roleta sorteou para ele
  locale?: string;
  km?: number;
  paceS?: number;
  body: string;
}

interface PushTargets {
  gameId?: string;
  title?: string;
  recipients: Recipient[];
  starter?: string;
  isSuccess?: boolean;
  winners?: string | null;
  losers?: string | null;
}

interface ExpoTicket {
  status: "ok" | "error";
  id?: string;
  message?: string;
  details?: { error?: string };
}

const EXPO_PUSH_URL = "https://exp.host/--/api/v2/push/send";
const EXPO_ACCESS_TOKEN = Deno.env.get("EXPO_ACCESS_TOKEN") ?? "";

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

function json(body: unknown, status: number): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...CORS, "Content-Type": "application/json" },
  });
}

async function sendExpo(messages: unknown[]): Promise<ExpoTicket[]> {
  const headers: Record<string, string> = {
    "Accept": "application/json",
    "Content-Type": "application/json",
  };
  if (EXPO_ACCESS_TOKEN !== "") headers.Authorization = `Bearer ${EXPO_ACCESS_TOKEN}`;
  const res = await fetch(EXPO_PUSH_URL, { method: "POST", headers, body: JSON.stringify(messages) });
  const body = await res.json().catch(() => null) as { data?: ExpoTicket[] } | null;
  return body?.data ?? messages.map(() => ({ status: "error" as const, message: `http_${res.status}` }));
}

Deno.serve(async (req: Request): Promise<Response> => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: CORS });
  }
  if (req.method !== "POST") {
    return json({ error: "method_not_allowed" }, 405);
  }

  const authHeader = req.headers.get("Authorization");
  if (!authHeader) {
    return json({ error: "not_authenticated" }, 401);
  }

  const input = await req.json().catch(() => null) as { gameId?: unknown; kind?: unknown } | null;
  const gameId = typeof input?.gameId === "string" ? input.gameId : "";
  if (!/^[0-9a-f-]{36}$/i.test(gameId)) {
    return json({ error: "invalid_game" }, 400);
  }

  const isResult = input?.kind === "result";
  const rpc = isResult ? "team_game_result_targets" : "team_game_push_targets";
  const type = isResult ? "team_game_result" : "team_game";

  const userClient = createClient(
    Deno.env.get("SUPABASE_URL") ?? "",
    Deno.env.get("SUPABASE_ANON_KEY") ?? "",
    {
      global: { headers: { Authorization: authHeader } },
      auth: { persistSession: false, autoRefreshToken: false },
    },
  );

  const { data, error } = await userClient.rpc(rpc, { p_game: gameId });
  if (error) {
    const status = error.message.includes("not_authenticated") ? 401 : 500;
    return json({ error: "targets_failed", detail: error.message }, status);
  }

  const targets = data as PushTargets;
  if (targets.recipients.length === 0) {
    return json({ notified: 0 }, 200);
  }

  // Cada colega recebe na língua dele (sem os dados crus: o texto em português)
  const textFor = (r: Recipient): { title?: string; body: string } => {
    const locale = localeOf(r.locale);
    if (isResult && targets.isSuccess !== undefined) {
      return gameResultText(locale, {
        isSuccess: targets.isSuccess,
        winners: targets.winners ?? null,
        losers: targets.losers ?? null,
      });
    }
    if (!isResult && targets.starter && r.km !== undefined && r.paceS !== undefined) {
      const km = locale === "en-US" ? r.km.toFixed(1) : r.km.toFixed(1).replace(".", ",");
      return gameStartText(locale, { starter: targets.starter, km, pace: fmtPace(r.paceS) });
    }
    return { title: targets.title, body: r.body };
  };
  const messages = targets.recipients.map((r) => ({
    to: r.token,
    ...textFor(r),
    sound: "default",
    data: { type, gameId: targets.gameId },
  }));
  const tickets = await sendExpo(messages);

  // Registra o resultado de cada envio (push_log: ok ou o erro da Expo) e
  // tira da tabela os tokens que a Expo diz não existirem mais.
  const admin = createClient(
    Deno.env.get("SUPABASE_URL") ?? "",
    Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "",
    { auth: { persistSession: false, autoRefreshToken: false } },
  );
  await admin.from("push_log").insert(targets.recipients.map((r, i) => ({
    kind: type,
    from_user: null,
    to_user: r.userId,
    status: tickets[i]?.status ?? "error",
    error: tickets[i]?.status === "ok" ? null : (tickets[i]?.details?.error ?? tickets[i]?.message ?? "no_ticket"),
    ticket_id: tickets[i]?.id ?? null,
  })));
  const dead = targets.recipients
    .filter((_, i) => tickets[i]?.details?.error === "DeviceNotRegistered")
    .map((r) => r.token);
  if (dead.length > 0) {
    await admin.from("device_tokens").delete().in("token", dead);
  }

  return json({
    notified: tickets.filter((t) => t.status === "ok").length,
    failed: tickets.filter((t) => t.status !== "ok").map((t) => t.details?.error ?? t.message ?? "error"),
  }, 200);
});
