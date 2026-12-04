import { localize } from "@/i18n";

import { PRIZE_TRANSLATIONS } from "./translations";

// Textos em português (base); as outras línguas ficam em translations.ts
export const PRIZE_PT = {
	medal: "MEDALHA",
	team: "CONQUISTA DA EQUIPE",
	unlocked: "Conquistada",
	locked: "Bloqueada",
	lockedHint: "Ainda falta conquistar",
	share: "Compartilhar",
	close: "Fechar",
	closeLabel: "Fechar o prêmio",
	newTitle: "NOVA CONQUISTA!",
	newMedal: "Você desbloqueou uma medalha",
	newTeam: "Sua equipe desbloqueou uma conquista",
} as const;

export const PRIZE_COPY = localize(PRIZE_PT, PRIZE_TRANSLATIONS);
