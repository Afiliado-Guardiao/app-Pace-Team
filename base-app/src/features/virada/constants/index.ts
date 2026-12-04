import { IViradaState } from "@/lib/pace";
import { localize } from "@/i18n";

import {
	HERO_TITLES_TRANSLATIONS,
	VIRADA_TRANSLATIONS,
	WEEK_DAYS_TRANSLATIONS,
} from "./translations";

// Textos em português (base); as outras línguas ficam em translations.ts
export const VIRADA_PT = {
	title: "Modo virada",
	simulate: "Simular estado da disputa",
	helpTeam: "Vou ajudar meu time",
	keepLead: "Manter a liderança",
	cityRanking: "Ranking da cidade",
	seeAll: "Ver tudo",
	weekly: "Desempenho semanal",
	perDay: "pts / dia",
	headToHead: "Últimos confrontos",
	contribution: "Contribuição do time",
	you: "Você",
	difference: "Diferença",
	position: "Posição",
	closesIn: "Fecha em",
	emptyNoTeamTitle: "Entre numa equipe",
	emptyNoTeamBody:
		"O Modo Virada mostra a disputa da sua equipe com a que está logo à frente no ranking da cidade.",
	emptyNoTeamAction: "Ir para Equipe",
	emptyNoRivalTitle: "Ainda sem rival",
	emptyNoRivalBody:
		"Assim que outra equipe da sua categoria correr na sua cidade, a disputa aparece aqui.",
	emptyNoRivalAction: "Ver ranking",
	win: "V",
	loss: "D",
	vs: "VS",
	notifications: "Notificações",
	share: (pct: number) => ` pts · ${String(pct)}%`,
} as const;

export const VIRADA_COPY = localize(VIRADA_PT, VIRADA_TRANSLATIONS);

// Título do placar: começo + palavra em destaque
export const HERO_TITLES_PT: Record<IViradaState, { start: string; highlight: string }> = {
	equal: { start: "Placar", highlight: "apertado" },
	overtaking: { start: "Estamos", highlight: "chegando" },
	done: { start: "Virada", highlight: "concluída!" },
};

export const HERO_TITLES = localize(HERO_TITLES_PT, HERO_TITLES_TRANSLATIONS);

// Dias do gráfico "pts / dia" (segunda a domingo)
export const WEEK_DAYS_PT = ["S", "T", "Q", "Q", "S", "S", "D"] as const;

export const WEEK_DAYS = localize(WEEK_DAYS_PT, WEEK_DAYS_TRANSLATIONS);
