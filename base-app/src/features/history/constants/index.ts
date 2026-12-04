import { localize } from "@/i18n";

import {
	HISTORY_FILTERS_TRANSLATIONS,
	HISTORY_TRANSLATIONS,
	MONTH_NAMES_TRANSLATIONS,
	WEEK_DAYS_TRANSLATIONS,
} from "./translations";

// Textos em português (base); as outras línguas ficam em translations.ts
export const HISTORY_PT = {
	title: "Histórico",
	calendar: "Calendário",
	pickMonth: "Escolha o mês e o dia",
	pickDayHint: "Toque num dia marcado para ver só as corridas dele.",
	wholeMonth: "Ver o mês inteiro",
	runsOnDay: (n: number): string => (n === 1 ? "1 corrida" : `${String(n)} corridas`),
	month: "Outubro",
	monthKm: "36,5",
	runs: "Corridas",
	runsValue: "4",
	points: "Pontos",
	pointsValue: "266",
	gameDone: "Roleta da equipe · concluiu",
	gameFailed: "Roleta da equipe · não concluiu",
	gameGoal: "Desafio:",
	empty: "Nenhuma corrida aqui ainda. As corridas que você terminar aparecem nesta lista.",
	teamEmpty:
		"Nenhuma corrida da equipe ainda. Quando alguém da equipe correr, a corrida aparece aqui.",
	teamRoutes:
		"O percurso de cada colega aparece se ele ligar Perfil › Privacidade › Compartilhar rotas com a equipe.",
	invalidNote:
		"Corridas com sinal de GPS inconsistente ou ritmo fora do padrão humano não pontuam. Você pode pedir revisão.",
	// "16 de nov" (mês por extenso entra inteiro; cada língua corta como quiser)
	dayShort: (day: number, month: string): string =>
		`${String(day)} de ${month.slice(0, 3).toLowerCase()}`,
	// "16 de novembro" (leitor de tela)
	dayLong: (day: number, month: string): string => `${String(day)} de ${month.toLowerCase()}`,
	gameGoalText: (goal: string, km: number, time: string): string =>
		`${goal} ${String(km)} km em até ${time}`,
} as const;

export const HISTORY_COPY = localize(HISTORY_PT, HISTORY_TRANSLATIONS);

// Cabeçalho da grade de dias (começa no domingo)
export const WEEK_DAYS_PT = ["D", "S", "T", "Q", "Q", "S", "S"] as const;

export const WEEK_DAYS = localize(WEEK_DAYS_PT, WEEK_DAYS_TRANSLATIONS);

export const MONTH_NAMES_PT = [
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

export const MONTH_NAMES = localize(MONTH_NAMES_PT, MONTH_NAMES_TRANSLATIONS);

// Filtros na ordem: todas, validadas, pendentes, equipe ("Equipe" = corridas
// de todos da minha equipe). O filtro escolhido é o rótulo na língua atual.
export const HISTORY_FILTERS_PT = ["Todas", "Validadas", "Pendentes", "Equipe"] as const;

export const HISTORY_FILTERS = localize(HISTORY_FILTERS_PT, HISTORY_FILTERS_TRANSLATIONS);
