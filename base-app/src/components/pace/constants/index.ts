// Direto do localize (o barrel @/i18n puxa o Supabase, que quebra os testes do design system)
import { localize } from "@/i18n/localize";

import { PACE_UI_TRANSLATIONS } from "./translations";

// Textos padrão dos componentes do design system (português = base; as outras
// línguas ficam em translations.ts). Lidos na hora de desenhar.
export const PACE_UI_PT = {
	close: "Fechar",
	back: "Voltar",
	showPassword: "Mostrar senha",
	demo: "Dados de exemplo",
	you: "VOCÊ",
	pointsUnit: " pts",
	// Rótulo de acessibilidade do pódio: "1º Equipe X"
	place: (n: number, name: string): string => `${String(n)}º ${name}`,
} as const;

export const PACE_UI_COPY = localize(PACE_UI_PT, PACE_UI_TRANSLATIONS);
