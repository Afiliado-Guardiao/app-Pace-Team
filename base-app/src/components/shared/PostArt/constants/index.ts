import { localize } from "@/i18n";

import { POST_ART_TRANSLATIONS } from "./translations";

// Textos em português (base); as outras línguas ficam em translations.ts
export const POST_ART_PT = {
	distance: "Distância",
	pace: "Pace",
	time: "Tempo",
	photo: "Foto da corrida",
	yourTeam: "Sua equipe",
	ranking: "No ranking",
} as const;

export const POST_ART_COPY = localize(POST_ART_PT, POST_ART_TRANSLATIONS);
