// Textos dos avisos (push) nas 6 línguas do PACE TEAM. Cada destinatário
// recebe na língua que escolheu no app (profiles.locale); sem ela, português.

export type Locale = "pt-BR" | "en-US" | "es-ES" | "fr-FR" | "de-DE" | "it-IT";

const LOCALES: readonly Locale[] = ["pt-BR", "en-US", "es-ES", "fr-FR", "de-DE", "it-IT"];

export const localeOf = (value: unknown): Locale =>
  LOCALES.includes(value as Locale) ? (value as Locale) : "pt-BR";

// Inglês usa ponto decimal; as outras línguas, vírgula
const decimal = (locale: Locale, n: number, digits: number): string => {
  const text = n.toFixed(digits);
  return locale === "en-US" ? text : text.replace(".", ",");
};

export const fmtDistance = (locale: Locale, meters: number): string =>
  meters < 1000 ? `${Math.round(meters)} m` : `${decimal(locale, meters / 1000, 2)} km`;

export const fmtClock = (seconds: number): string => {
  const s = Math.max(0, Math.round(seconds));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const ss = String(s % 60).padStart(2, "0");
  return h > 0 ? `${h}:${String(m).padStart(2, "0")}:${ss}` : `${m}:${ss}`;
};

export const fmtPace = (secondsPerKm: number): string => {
  const s = Math.max(0, Math.round(secondsPerKm));
  return `${Math.floor(s / 60)}'${String(s % 60).padStart(2, "0")}"`;
};

const firstName = (name: string): string => name.trim().split(" ")[0] || name;

interface IRunDone {
  author: string;
  distance: string;
  clock: string;
  points: number;
  treadmill: boolean;
}

// "fulano concluiu uma corrida"
export const runDoneText = (locale: Locale, r: IRunDone): { title: string; body: string } => {
  const pts = r.points > 0 ? r.points : 0;
  const t = {
    "pt-BR": {
      title: `${r.author} concluiu uma corrida${r.treadmill ? " na esteira" : ""}`,
      body: `${r.distance} em ${r.clock}${pts ? ` · +${pts} pts para o time` : ""}`,
    },
    "en-US": {
      title: `${r.author} finished a ${r.treadmill ? "treadmill " : ""}run`,
      body: `${r.distance} in ${r.clock}${pts ? ` · +${pts} pts for the team` : ""}`,
    },
    "es-ES": {
      title: `${r.author} terminó una carrera${r.treadmill ? " en cinta" : ""}`,
      body: `${r.distance} en ${r.clock}${pts ? ` · +${pts} pts para el equipo` : ""}`,
    },
    "fr-FR": {
      title: `${r.author} a terminé une course${r.treadmill ? " sur tapis" : ""}`,
      body: `${r.distance} en ${r.clock}${pts ? ` · +${pts} pts pour l'équipe` : ""}`,
    },
    "de-DE": {
      title: `${r.author} hat einen ${r.treadmill ? "Laufband-" : ""}Lauf beendet`,
      body: `${r.distance} in ${r.clock}${pts ? ` · +${pts} Pkt. fürs Team` : ""}`,
    },
    "it-IT": {
      title: `${r.author} ha completato una corsa${r.treadmill ? " sul tapis roulant" : ""}`,
      body: `${r.distance} in ${r.clock}${pts ? ` · +${pts} pt per la squadra` : ""}`,
    },
  };
  return t[locale];
};

// Roleta: "fulano sorteou para você: X km no pace Y"
export const gameStartText = (
  locale: Locale,
  g: { starter: string; km: string; pace: string },
): { title: string; body: string } => {
  const t = {
    "pt-BR": {
      title: "Você está na roleta da equipe!",
      body: `${g.starter} sorteou para você: ${g.km} km no pace ${g.pace}/km. Toque para correr.`,
    },
    "en-US": {
      title: "You're in the team spin wheel!",
      body: `${g.starter} drew for you: ${g.km} km at ${g.pace}/km pace. Tap to run.`,
    },
    "es-ES": {
      title: "¡Estás en la ruleta del equipo!",
      body: `${g.starter} sorteó para ti: ${g.km} km a ritmo ${g.pace}/km. Toca para correr.`,
    },
    "fr-FR": {
      title: "Vous êtes dans la roue de l'équipe !",
      body: `${g.starter} a tiré pour vous : ${g.km} km à l'allure ${g.pace}/km. Touchez pour courir.`,
    },
    "de-DE": {
      title: "Du bist beim Team-Glücksrad dabei!",
      body: `${g.starter} hat für dich gezogen: ${g.km} km bei Pace ${g.pace}/km. Tippe zum Laufen.`,
    },
    "it-IT": {
      title: "Sei nella ruota della squadra!",
      body: `${g.starter} ha estratto per te: ${g.km} km al passo ${g.pace}/km. Tocca per correre.`,
    },
  };
  return t[locale];
};

// Roleta terminou
export const gameResultText = (
  locale: Locale,
  g: { isSuccess: boolean; winners: string | null; losers: string | null },
): { title: string; body: string } => {
  const join = (parts: (string | null)[]): string => parts.filter(Boolean).join(" ");
  const t = {
    "pt-BR": {
      title: "A roleta da equipe terminou",
      body: g.isSuccess
        ? "Todos cumpriram! Toque para ver o resultado."
        : join([g.winners && `Cumpriu: ${g.winners}.`, g.losers && `Não cumpriu: ${g.losers}.`, "Toque para ver."]),
    },
    "en-US": {
      title: "The team spin wheel is over",
      body: g.isSuccess
        ? "Everyone made it! Tap to see the result."
        : join([g.winners && `Made it: ${g.winners}.`, g.losers && `Missed: ${g.losers}.`, "Tap to see."]),
    },
    "es-ES": {
      title: "La ruleta del equipo terminó",
      body: g.isSuccess
        ? "¡Todos lo lograron! Toca para ver el resultado."
        : join([g.winners && `Lo lograron: ${g.winners}.`, g.losers && `No lo lograron: ${g.losers}.`, "Toca para ver."]),
    },
    "fr-FR": {
      title: "La roue de l'équipe est terminée",
      body: g.isSuccess
        ? "Tout le monde a réussi ! Touchez pour voir le résultat."
        : join([g.winners && `Réussi : ${g.winners}.`, g.losers && `Pas réussi : ${g.losers}.`, "Touchez pour voir."]),
    },
    "de-DE": {
      title: "Das Team-Glücksrad ist vorbei",
      body: g.isSuccess
        ? "Alle haben es geschafft! Tippe, um das Ergebnis zu sehen."
        : join([g.winners && `Geschafft: ${g.winners}.`, g.losers && `Nicht geschafft: ${g.losers}.`, "Tippe zum Ansehen."]),
    },
    "it-IT": {
      title: "La ruota della squadra è finita",
      body: g.isSuccess
        ? "Ce l'hanno fatta tutti! Tocca per vedere il risultato."
        : join([g.winners && `Ce l'ha fatta: ${g.winners}.`, g.losers && `Non ce l'ha fatta: ${g.losers}.`, "Tocca per vedere."]),
    },
  };
  return t[locale];
};

// Buddy: "fulano está online"
export const onlineText = (locale: Locale, name: string): { title: string; body: string } => {
  const n = firstName(name);
  const t = {
    "pt-BR": { title: `${n} está online`, body: "Bora correr junto? Dois toques atrás do celular e o Buddy aparece." },
    "en-US": { title: `${n} is online`, body: "Run together? Double-tap the back of your phone and Buddy shows up." },
    "es-ES": { title: `${n} está en línea`, body: "¿Corremos juntos? Dos toques detrás del móvil y aparece Buddy." },
    "fr-FR": { title: `${n} est en ligne`, body: "On court ensemble ? Deux tapes au dos du téléphone et Buddy apparaît." },
    "de-DE": { title: `${n} ist online`, body: "Zusammen laufen? Zweimal hinten aufs Handy tippen und Buddy erscheint." },
    "it-IT": { title: `${n} è online`, body: "Corriamo insieme? Due tocchi sul retro del telefono e appare Buddy." },
  };
  return t[locale];
};

// "Sua equipe está correndo, só falta você!"
export const teamRunStartText = (locale: Locale, name: string): { title: string; body: string } => {
  const t = {
    "pt-BR": { title: "Sua equipe está correndo, só falta você! 🏃", body: `${name} começou a correr agora. Bora junto?` },
    "en-US": { title: "Your team is running, you're the only one missing! 🏃", body: `${name} just started running. Join in?` },
    "es-ES": { title: "¡Tu equipo está corriendo, solo faltas tú! 🏃", body: `${name} empezó a correr ahora. ¿Te sumas?` },
    "fr-FR": { title: "Votre équipe court, il ne manque que vous ! 🏃", body: `${name} vient de commencer à courir. On y va ?` },
    "de-DE": { title: "Dein Team läuft, nur du fehlst noch! 🏃", body: `${name} läuft gerade los. Kommst du mit?` },
    "it-IT": { title: "La tua squadra sta correndo, manchi solo tu! 🏃", body: `${name} ha appena iniziato a correre. Ti unisci?` },
  };
  return t[locale];
};

// PACE AI: em que língua responder
export const AI_LANGUAGE: Record<Locale, string> = {
  "pt-BR": "português do Brasil",
  "en-US": "English",
  "es-ES": "español",
  "fr-FR": "français",
  "de-DE": "Deutsch",
  "it-IT": "italiano",
};
