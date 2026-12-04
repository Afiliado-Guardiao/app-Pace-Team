import { localize } from "@/i18n";

import { ROUTE_COMPARE_TRANSLATIONS } from "./translations";

// Textos em português (base); as outras línguas ficam em translations.ts
export const ROUTE_COMPARE_PT = {
	title: "Mesmo percurso de ",
	faster: " mais rápido",
	slower: " mais lento",
	tie: "Mesmo tempo da última vez",
	now: " agora · ",
	before: " antes",
	pace: "Pace: ",
	cheerFast: "Recorde no percurso! Você está voando 🎉",
	cheerSlow: "Quase! Na próxima você bate o seu tempo.",
	cheerTie: "Empatou com você mesmo. Bora superar!",
} as const;

export const ROUTE_COMPARE_COPY = localize(ROUTE_COMPARE_PT, ROUTE_COMPARE_TRANSLATIONS);
