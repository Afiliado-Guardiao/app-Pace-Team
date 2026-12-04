import { localize } from "@/i18n";

import {
	ANALYTICS_INSIGHTS_TRANSLATIONS,
	ANALYTICS_PREVIEW_TRANSLATIONS,
	ANALYTICS_TRANSLATIONS,
} from "./translations";

// Textos em português (base); as outras línguas ficam em translations.ts
export const ANALYTICS_PT = {
	title: "Team Analytics",
	weekLabel: "ESTA SEMANA",
	km: "km",
	vsLast: " vs semana passada",
	ran: " correram",
	of: " de ",
	// Posição da equipe na cidade (ex.: "3º na cidade")
	position: (n: number): string => `${String(n)}º na cidade`,
	// Posição curta no gráfico do ranking (ex.: "3º")
	rankPos: (n: number): string => `${String(n)}º`,
	weeksTitle: "Últimas 8 semanas",
	weeksSub: "Quilômetros da equipe por semana",
	rankTitle: "Posição no ranking",
	rankSub: "Na sua cidade e categoria, semana a semana",
	rankNone: "–",
	periodTitle: "Últimas 4 semanas",
	periodPrev: "4 semanas antes",
	rivalTitle: "Disputa da semana",
	rivalBehind: "Faltam ",
	rivalBehindEnd: " para alcançar a ",
	rivalAhead: "Vocês estão ",
	rivalAheadEnd: " à frente da ",
	rivalNone: "Nenhuma equipe da sua cidade e categoria para disputar ainda.",
	membersTitle: "Integrantes",
	membersSub: "Km da semana · dias com corrida",
	consistent: "Mais constante",
	needsHelp: "Precisa de força",
	you: " (você)",
	daysWeek: " dias",
	insightsTitle: "Destaques",
	fair: "Só leitura: o Analytics mostra os números, não muda pontos nem ranking.",
	errorTitle: "Não deu para carregar agora",
	errorBody: "Confira a internet e tente de novo.",
	retry: "Tentar de novo",
	previewTitle: "Os relatórios da sua equipe",
	previewBody:
		"Com o Team Pro, estes relatórios aparecem com os números reais da sua equipe, atualizados a cada corrida.",
	previewCta: "Ver os relatórios da minha equipe",
	previewLock: "PRO",
} as const;

export const ANALYTICS_COPY = localize(ANALYTICS_PT, ANALYTICS_TRANSLATIONS);

// Frases dos destaques (montadas com os números reais da equipe)
export const ANALYTICS_INSIGHTS_PT = {
	weekKm: (km: string): string => `A equipe correu ${km} km nesta semana.`,
	// delta já vem com sinal: "+15" / "-8"
	delta: (delta: string): string => `${delta}% em relação à semana passada.`,
	runners: (runners: number, members: number): string =>
		`${String(runners)} de ${String(members)} integrantes correram.`,
	rival: (km: string, name: string): string => `Faltam ${km} km para alcançar a ${name}.`,
	consistent: (name: string, days: number): string =>
		`Mais constante: ${name}, ${String(days)} dias de corrida na semana.`,
	climbedUp: (n: number): string =>
		`A equipe subiu ${String(n)} ${n === 1 ? "posição" : "posições"} no ranking.`,
	climbedDown: (n: number): string =>
		`A equipe caiu ${String(n)} ${n === 1 ? "posição" : "posições"} no ranking.`,
	notRan: (names: string): string => `Ainda não correram: ${names}. Bora chamar?`,
} as const;

export const ANALYTICS_INSIGHTS = localize(ANALYTICS_INSIGHTS_PT, ANALYTICS_INSIGHTS_TRANSLATIONS);

// O que o Team Analytics mostra (vitrine para quem ainda não tem o Pro)
export const ANALYTICS_PREVIEW_PT = [
	{
		icon: "trending-up",
		title: "Esta semana",
		text: "Km da equipe, quantos correram e a posição na cidade.",
	},
	{
		icon: "lightbulb",
		title: "Destaques",
		text: "Frases simples sobre o que melhorou e o que precisa de força.",
	},
	{
		icon: "chart-column",
		title: "Últimas 8 semanas",
		text: "Os km da equipe semana a semana, no gráfico.",
	},
	{
		icon: "swords",
		title: "Disputa da semana",
		text: "Quanto falta para alcançar a equipe da frente.",
	},
	{
		icon: "trophy",
		title: "Posição no ranking",
		text: "Como a equipe subiu ou caiu na cidade e na categoria.",
	},
	{
		icon: "users",
		title: "Integrantes",
		text: "Km e dias com corrida de cada um, o mais constante e quem precisa de força.",
	},
] as const;

export const ANALYTICS_PREVIEW = localize(ANALYTICS_PREVIEW_PT, ANALYTICS_PREVIEW_TRANSLATIONS);
