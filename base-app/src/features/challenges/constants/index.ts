import { localize } from "@/i18n";

import {
	CHALLENGE_TABS_TRANSLATIONS,
	CHALLENGE_TRANSLATIONS,
	CHALLENGES_INDIVIDUAL_TRANSLATIONS,
	CHALLENGES_TEAM_TRANSLATIONS,
	CHALLENGES_TRANSLATIONS,
	MONTHS_TRANSLATIONS,
} from "./translations";

// Textos em português (base); as outras línguas ficam em translations.ts
export const CHALLENGES_PT = {
	title: "Desafios e conquistas",
	individual: "Individuais",
	team: "Equipe",
	unlocked: "Medalhas",
	health:
		"Descanso também é treino. Sentiu dor ou cansaço fora do normal? Pause — nenhum desafio vale uma lesão.",
	noMedals: "Conclua desafios para desbloquear suas primeiras medalhas.",
} as const;

export const CHALLENGES_COPY = localize(CHALLENGES_PT, CHALLENGES_TRANSLATIONS);

// Desafios reais (o progresso vem das corridas salvas)
export const CHALLENGE_PT = {
	km40: "Correr 40 km na semana",
	km40Reward: "Medalha Constância",
	runs5: "Completar 5 treinos",
	runs5Reward: "Medalha Ritmo",
	record: "Bater seu recorde de 5 km",
	recordReward: "Medalha Explosão",
	recordNow: "Atual ",
	recordNew: "Novo recorde ",
	recordFirst: "Corra 5 km para marcar seu tempo",
	endsSunday: "Termina dom",
	teamKmPrefix: "Time: ",
	teamKmSuffix: " km coletivos",
	teamKmReward: "Meta coletiva da semana",
	streak: "Correr 8 semanas seguidas",
	streakDue: "1 corrida do time por semana",
	streakReward: "Conquista 8 sem.",
	weeks: " semanas",
	noTeam: "Entre numa equipe para ver os desafios do time.",
} as const;

export const CHALLENGE_COPY = localize(CHALLENGE_PT, CHALLENGE_TRANSLATIONS);

export const MONTHS_PT = [
	"Janeiro",
	"Fevereiro",
	"Março",
	"Abril",
	"Maio",
	"Junho",
	"Julho",
	"Agosto",
	"Setembro",
	"Outubro",
	"Novembro",
	"Dezembro",
] as const;

export const MONTHS = localize(MONTHS_PT, MONTHS_TRANSLATIONS);

export const CHALLENGE_TABS_PT = [
	{ value: "ind", label: "Individuais" },
	{ value: "team", label: "Equipe" },
] as const;

export const CHALLENGE_TABS = localize(CHALLENGE_TABS_PT, CHALLENGE_TABS_TRANSLATIONS);

export interface IChallenge {
	icon: string;
	title: string;
	value: number;
	max: number;
	valueLabel: string;
	due: string;
	reward: string;
}

export const CHALLENGES_INDIVIDUAL_PT: readonly IChallenge[] = [
	{
		icon: "route",
		title: "Correr 40 km na semana",
		value: 32.4,
		max: 40,
		valueLabel: "32,4 / 40 km",
		due: "Termina dom",
		reward: "Medalha Constância",
	},
	{
		icon: "calendar-check",
		title: "Completar 5 treinos",
		value: 4,
		max: 5,
		valueLabel: "4 / 5",
		due: "Termina dom",
		reward: "+40 pts bônus",
	},
	{
		icon: "zap",
		title: "Bater seu recorde de 5 km",
		value: 0,
		max: 1,
		valueLabel: "Atual 23'40\"",
		due: "Outubro",
		reward: "Medalha Explosão",
	},
];

export const CHALLENGES_INDIVIDUAL = localize(
	CHALLENGES_INDIVIDUAL_PT,
	CHALLENGES_INDIVIDUAL_TRANSLATIONS,
);

export const CHALLENGES_TEAM_PT: readonly IChallenge[] = [
	{
		icon: "users",
		title: "Time: 250 km coletivos",
		value: 182,
		max: 250,
		valueLabel: "182 / 250 km",
		due: "Termina dom",
		reward: "Escudo dourado",
	},
	{
		icon: "flag",
		title: "Temporada 3 — participar 8 semanas",
		value: 6,
		max: 8,
		valueLabel: "6 / 8 semanas",
		due: "30 nov",
		reward: "Selo Temporada 3",
	},
];

export const CHALLENGES_TEAM = localize(CHALLENGES_TEAM_PT, CHALLENGES_TEAM_TRANSLATIONS);

export const UNLOCKED = [
	{ icon: "sunrise", label: "Madrugador", color: "orange300" },
	{ icon: "mountain", label: "100 km", color: "orange400" },
	{ icon: "medal", label: "Top 5 cidade", color: "rankGold" },
] as const;
