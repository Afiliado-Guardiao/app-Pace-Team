import { IFloatingToastData } from "@/components/pace";
import { localize } from "@/i18n";

import {
	STUDIO_TABS_TRANSLATIONS,
	STUDIO_TOASTS_TRANSLATIONS,
	STUDIO_TRANSLATIONS,
} from "./translations";

export type IStudioTab = "cores" | "acessorios" | "efeitos";

// Textos em português (base); as outras línguas ficam em translations.ts
export const STUDIO_TABS_PT: readonly { value: IStudioTab; label: string }[] = [
	{ value: "cores", label: "Cores" },
	{ value: "acessorios", label: "Acessórios" },
	{ value: "efeitos", label: "Efeitos" },
];

export const STUDIO_TABS = localize(STUDIO_TABS_PT, STUDIO_TABS_TRANSLATIONS);

export const STUDIO_PT = {
	title: "BUDDY STUDIO",
	tagline: "Deixe o seu Buddy com a sua cara.",
	pro: "PRO",
	none: "Nenhum",
	mine: "Meu visual",
	apply: "Aplicar no meu Buddy",
	applied: "Aplicado",
	reset: "Voltar ao visual conquistado",
	tryHint: "Toque para experimentar. Nada muda até você aplicar.",
	fair: "Tudo o que você conquista correndo continua seu e grátis. O Studio é só estilo, sem vantagem no ranking.",
	effectHint: {
		faiscas: "Faíscas laranja em volta",
		estrelas: "Estrelinhas brilhando",
		aura: "Brilho laranja em volta",
	},
} as const;

export const STUDIO_COPY = localize(STUDIO_PT, STUDIO_TRANSLATIONS);

export const STUDIO_TOASTS_PT: Record<"applied" | "reset", IFloatingToastData> = {
	applied: {
		tone: "success",
		icon: "check",
		title: "Buddy atualizado!",
		message: "O novo visual já está no app.",
	},
	reset: { tone: "success", icon: "check", title: "Visual conquistado de volta" },
};

export const STUDIO_TOASTS = localize(STUDIO_TOASTS_PT, STUDIO_TOASTS_TRANSLATIONS);
