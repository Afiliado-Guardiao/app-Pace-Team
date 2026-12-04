// =============================================================================
// Edge Function: team-run-push
// -----------------------------------------------------------------------------
// O app (ou o Buddy, fora do app) chama ao salvar uma corrida. Manda o push
// "Fulano concluiu uma corrida" para os colegas de equipe, com o id da corrida
// para o app abrir a corrida ao tocar na notificação.
//
// Seguranca: verify_jwt ligado. A RPC team_run_push_targets roda com o JWT de
// quem chamou: só o autor da corrida pede, uma vez por corrida, até 1 h depois.
// A service_role só é usada para apagar tokens que a Expo diz não existirem.
//
// Deploy:  supabase functions deploy team-run-push
// Secret opcional: EXPO_ACCESS_TOKEN (se o "push security" da Expo estiver ligado)
// =============================================================================

import { createClient } from "npm:@supabase/supabase-js@2";

import { fmtClock, fmtDistance, localeOf, runDoneText } from "../_shared/pushText.ts";

interface Recipient {
  userId: string;
  token: string;
  // Língua do colega (profiles.locale)
  locale?: string;
}

interface PushTargets {
  runId?: string;
  title?: string;
  body?: string;
  recipients: Recipient[];
  // Dados crus para montar o texto na língua de cada um
  author?: string;
  distanceM?: number;
  durationS?: number;
  points?: number;
  place?: string;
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

  const input = await req.json().catch(() => null) as { runId?: unknown } | null;
  const runId = typeof input?.runId === "string" ? input.runId : "";
  if (!/^[0-9a-f-]{36}$/i.test(runId)) {
    return json({ error: "invalid_run" }, 400);
  }

  const userClient = createClient(
    Deno.env.get("SUPABASE_URL") ?? "",
    Deno.env.get("SUPABASE_ANON_KEY") ?? "",
    {
      global: { headers: { Authorization: authHeader } },
      auth: { persistSession: false, autoRefreshToken: false },
    },
  );

  const { data, error } = await userClient.rpc("team_run_push_targets", { p_run_id: runId });
  if (error) {
    const status = error.message.includes("not_authenticated") ? 401 : 500;
    return json({ error: "targets_failed", detail: error.message }, status);
  }

  const targets = data as PushTargets;
  if (targets.recipients.length === 0) {
    return json({ notified: 0 }, 200);
  }

  // Cada colega recebe na língua dele (sem os dados crus: o texto em português)
  const textFor = (r: Recipient): { title?: string; body?: string } => {
    if (targets.author === undefined || targets.distanceM === undefined) {
      return { title: targets.title, body: targets.body };
    }
    const locale = localeOf(r.locale);
    return runDoneText(locale, {
      author: targets.author,
      distance: fmtDistance(locale, targets.distanceM),
      clock: fmtClock(targets.durationS ?? 0),
      points: targets.points ?? 0,
      treadmill: targets.place === "treadmill",
    });
  };
  const messages = targets.recipients.map((r) => ({
    to: r.token,
    ...textFor(r),
    sound: "default",
    data: { type: "team_run", runId: targets.runId },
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
    kind: "team_run",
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
