import { localize } from "@/i18n";

import welcomeVideo from "../../../../assets/video/welcome-v2.mp4";

import { WELCOME_TOASTS_TRANSLATIONS, WELCOME_TRANSLATIONS } from "./translations";

export const WELCOME_VIDEO = welcomeVideo;

// Textos em português (base); as outras línguas ficam em translations.ts
export const WELCOME_PT = {
	slogan: "Corra junto. Suba no ranking.",
	title: "Sua corrida vale pontos para o seu time",
	termsStart: "Ao continuar, você aceita os ",
	terms: "Termos de Uso",
	and: " e a ",
	privacy: "Política de Privacidade",
	termsEnd:
		". A câmera e a galeria só são usadas quando você escolhe tirar ou enviar uma foto, e pedimos sua permissão antes.",
	apple: "Continuar com Apple",
	google: "Continuar com Google",
	email: "Entrar com e-mail e senha",
	catalog: "Catálogo PACE (dev)",
} as const;

export const WELCOME_COPY = localize(WELCOME_PT, WELCOME_TRANSLATIONS);

export const WELCOME_TOASTS_PT = {
	appleUnavailable: {
		tone: "info",
		title: "Login com Apple",
		message: "Disponível no app instalado no iPhone. Use e-mail e senha por enquanto.",
	},
	appleError: {
		tone: "warning",
		title: "Não deu para entrar com Apple",
		message: "Tente de novo ou use e-mail e senha.",
	},
	google: {
		tone: "warning",
		title: "Não deu para entrar com Google",
		message: "Tente de novo ou use e-mail e senha.",
	},
} as const;

export const WELCOME_TOASTS = localize(WELCOME_TOASTS_PT, WELCOME_TOASTS_TRANSLATIONS);

export const WELCOME_ROUTES = { CATALOG: "/catalog" } as const;
