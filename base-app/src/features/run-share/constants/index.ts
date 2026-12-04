import { ImageSourcePropType } from "react-native";

import { IPaceGradientName } from "@/theme";
import { PHOTOS } from "@/lib/pace";
import { localize } from "@/i18n";

import {
	SHARE_BGS_TRANSLATIONS,
	SHARE_TEMPLATES_TRANSLATIONS,
	SHARE_TRANSLATIONS,
} from "./translations";

// Arte dos stories em pixels (exportada em 1080 × 1920)
export const STORY = { width: 1080, height: 1920 } as const;

export const SHARE_FALLBACK = { seconds: 1610, km: 5.24 } as const;

export type IShareTemplateId =
	| "equipe"
	| "centro"
	| "classico"
	| "destaque"
	| "integrantes"
	| "minimal";

export const SHARE_TEMPLATES_PT: readonly { id: IShareTemplateId; name: string }[] = [
	{ id: "equipe", name: "Equipe" },
	{ id: "centro", name: "Centro" },
	{ id: "classico", name: "Clássico" },
	{ id: "destaque", name: "Destaque" },
	{ id: "integrantes", name: "Integrantes" },
	{ id: "minimal", name: "Minimal" },
];

export const SHARE_TEMPLATES = localize(SHARE_TEMPLATES_PT, SHARE_TEMPLATES_TRANSLATIONS);

export interface IShareBackground {
	id: string;
	label: string;
	photo?: ImageSourcePropType;
	gradient?: IPaceGradientName;
}

export const SHARE_BGS_PT: readonly IShareBackground[] = [
	{ id: "none", label: "Sem fundo" },
	{ id: "photo1", label: "Pista", photo: PHOTOS.teamTrack },
	{ id: "photo2", label: "Pôr do sol", photo: PHOTOS.teamRunningSunset },
	{ id: "photo3", label: "Cidade", photo: PHOTOS.citySkylineDusk },
	{ id: "orange", label: "Laranja", gradient: "storyBgOrange" },
	{ id: "night", label: "Noite", gradient: "storyBgNight" },
];

export const SHARE_BGS = localize(SHARE_BGS_PT, SHARE_BGS_TRANSLATIONS);

// Textos em português (base); as outras línguas ficam em translations.ts
export const SHARE_PT = {
	title: "Compartilhar",
	templates: "Templates",
	background: "Fundo",
	share: "Compartilhar",
	notePlain: "PNG sem fundo · cole por cima da sua foto",
	notePhoto: "Imagem 1080×1920 para stories",
	noteDemo: " · dados de exemplo",
	template: "Template ",
	toastShared: "Pronto para compartilhar",
	toastUnavailable: "Compartilhar imagem fica disponível no app do iPhone",
	toastError: "Não foi possível gerar a imagem",
	teamRun: "CORRIDA DA EQUIPE",
	runners: " corredores",
	kmWithTeam: "QUILÔMETROS COM A EQUIPE",
	metersWithTeam: "METROS COM A EQUIPE",
	yourTeam: "SUA EQUIPE",
	inRanking: "NO RANKING",
	distance: "Distância",
	pace: "Pace",
	time: "Tempo",
	points: "Pontos",
	you: "Você",
	noTeam: "SEM EQUIPE",
} as const;

export const SHARE_COPY = localize(SHARE_PT, SHARE_TRANSLATIONS);
