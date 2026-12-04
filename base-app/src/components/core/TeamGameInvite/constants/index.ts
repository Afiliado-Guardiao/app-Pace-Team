import { localize } from "@/i18n";

import { INVITE_TRANSLATIONS } from "./translations";

// Textos em português (base); as outras línguas ficam em translations.ts
export const INVITE_PT = {
	title: "Você está na roleta da equipe!",
	called: (name: string) => `${name} chamou a roleta e girou um desafio para você.`,
	yours: "Seu desafio",
	all: "O desafio de cada um",
	accept: "Aceitar e correr",
	watch: "Ver a roleta",
	later: "Agora não",
	you: "Você",
	challenge: (km: number, pace: string) => `${String(km)} km · pace ${pace}/km`,
} as const;

export const INVITE_COPY = localize(INVITE_PT, INVITE_TRANSLATIONS);
