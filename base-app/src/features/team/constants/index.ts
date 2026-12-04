import { IPaceGradientName } from "@/theme";
import { localize } from "@/i18n";

import {
	MEDALS_TRANSLATIONS,
	PODIUM_METRICS_TRANSLATIONS,
	TEAM_TRANSLATIONS,
} from "./translations";

// Textos em português (base); as outras línguas ficam em translations.ts
export const TEAM_PT = {
	category: "5 x 5",
	settings: "Configurações da equipe",
	name: "Pace Sharks",
	place: "Campinas · Região Metropolitana · SP",
	position: "Posição",
	points: "Pontos",
	collectiveKm: "Km coletivos",
	invite: "Convidar amigos",
	ranking: "Ver ranking",
	podiumTitle: "Pódio da equipe",
	podiumSub: "Esta semana · reinicia na segunda",
	you: "Você",
	online: "Online agora · ",
	membersTitle: "Integrantes · ",
	membersAction: "Detalhes da equipe",
	weekKm: " km na semana",
	switchTeam: "Criar ou entrar em outra equipe",
	missingA: "Você está em ",
	missingB: "º · faltam ",
	missingC: " para o bronze",
	emptyTitleA: "Correr é melhor",
	emptyTitleB: "em ",
	emptyHighlight: "equipe",
	emptyBody: "Crie seu time ou entre em um para começar a pontuar no ranking.",
	inviteFrom: "Night Runners",
	inviteTitle: "Night Runners convidou você",
	inviteSub: "10 x 10 · Campinas · 2 vagas",
	accept: "Aceitar convite",
	decline: "Recusar",
	create: "Criar equipe",
	join: "Entrar em uma equipe",
	inviteTitleSuffix: " convidou você",
	inviteSpots: " vagas",
	errorTitle: "Equipe",
	leaveTitle: "Sair da equipe?",
	leaveBody:
		"Você deixa de pontuar por ela. Se for o capitão, a faixa passa para o integrante mais antigo.",
	leaveConfirm: "Sair da equipe",
	keep: "Continuar na equipe",
	joinTitle: "Entrar em uma equipe",
	joinBody: "Peça ao capitão o código da equipe (fica em Convidar amigos).",
	joinCode: "Código da equipe",
	joinConfirm: "Entrar",
	cancel: "Cancelar",
	captain: "Capitão",
	athlete: "Atleta",
	pts: "pts",
	medalOf: (name: string) => `Medalha de ${name}`,
	codePlaceholder: "EX.: 8F3K2Q1A",
} as const;

export const TEAM_COPY = localize(TEAM_PT, TEAM_TRANSLATIONS);

// Rótulo da métrica do pódio na língua atual: [pontos, km]
export type IPodiumMetric = string;
export const PODIUM_METRICS_PT: readonly IPodiumMetric[] = ["Pontos", "Km"];

export const PODIUM_METRICS = localize(PODIUM_METRICS_PT, PODIUM_METRICS_TRANSLATIONS);

// Ordem visual do pódio: 2º, 1º, 3º, com as alturas das colunas
export const PODIUM_SLOTS = [1, 0, 2] as const;
export const PODIUM_HEIGHTS = [124, 96, 78] as const;

export const MEDALS_PT: readonly {
	name: string;
	gradient: IPaceGradientName;
	glow: "medalGoldGlow" | "medalSilverGlow" | "medalBronzeGlow";
	ink: "medalGoldInk" | "medalSilverInk" | "medalBronzeInk";
}[] = [
	{ name: "Ouro", gradient: "medalGold", glow: "medalGoldGlow", ink: "medalGoldInk" },
	{ name: "Prata", gradient: "medalSilver", glow: "medalSilverGlow", ink: "medalSilverInk" },
	{ name: "Bronze", gradient: "medalBronze", glow: "medalBronzeGlow", ink: "medalBronzeInk" },
];

export const MEDALS = localize(MEDALS_PT, MEDALS_TRANSLATIONS);
