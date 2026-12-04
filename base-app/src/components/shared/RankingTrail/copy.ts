import { localize } from "@/i18n";

import { TRAIL_TRANSLATIONS } from "./translations";

// Textos em português (base); as outras línguas ficam em translations.ts
export const TRAIL_PT = {
	you: "VOCÊ",
	a11y: (rank: number, name: string, points: number) =>
		`${String(rank)}º lugar, ${name}, ${String(points)} pontos`,
	mine: ", sua equipe",
} as const;

export const TRAIL_COPY = localize(TRAIL_PT, TRAIL_TRANSLATIONS);
