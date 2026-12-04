import { localize } from "@/i18n";

import { RESULT_TRANSLATIONS } from "./translations";

// Textos em português (base); as outras línguas ficam em translations.ts
export const RESULT_PT = {
	title: "Resultado da roleta",
	win: (pts: number) => `Todos cumpriram! +${String(pts)} pontos para cada um.`,
	lose: (pts: number) => `Nem todos cumpriram. Quem não cumpriu perdeu ${String(pts)} pontos.`,
	done: "✓ Concluiu",
	failed: "✕ Não concluiu",
	goal: "Desafio",
	ran: "Correu",
	ok: "Entendi",
	you: "Você",
	notRun: "Não correu no prazo",
	goalText: (km: number, time: string, pace: string) =>
		`${String(km)} km em até ${time} (${pace}/km)`,
	ranText: (distance: string, time: string) => `${distance} em ${time}`,
	pts: "pts",
} as const;

export const RESULT_COPY = localize(RESULT_PT, RESULT_TRANSLATIONS);
