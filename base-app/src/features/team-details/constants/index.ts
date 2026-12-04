import { localize } from "@/i18n";

import { TEAM_DETAILS_TRANSLATIONS } from "./translations";

// Textos em português (base); as outras línguas ficam em translations.ts
export const TEAM_DETAILS_PT = {
	title: "Detalhes da equipe",
	share: "Compartilhar",
	edit: "Editar equipe",
	captainPass: "Trocar capitão",
	captainPickTitle: "Quem vai ser o capitão?",
	captainPickBody: "Escolha um integrante para ficar com a faixa de capitão.",
	captainNone: "Convide alguém para a equipe antes de passar a capitania.",
	captainConfirmTitle: (name: string) => `Passar a capitania para ${name}?`,
	captainConfirmBody:
		"Você vira integrante e continua correndo pela equipe. O novo capitão passa a editar a equipe e convidar. Se você paga o Team Pro, ele continua valendo para todos enquanto você estiver na equipe.",
	captainConfirm: "Passar a capitania",
	captainBack: "Escolher outra pessoa",
	cancel: "Cancelar",
	captainDone: "Capitania passada",
	errorTitle: "Equipe",
	shareA: "Bora correr com a ",
	shareB: " no PACE TEAM? No app, vá em Equipe > Entrar em uma equipe e use o código ",
	name: "Pace Sharks",
	category: "5 x 5",
	since: "Desde mar 2026",
	about: "Corredores de Campinas que treinam juntos no Taquaral às terças e no Barão aos domingos.",
	rank: "Ranking atual",
	rankValue: "4º",
	rankSub: "Anterior: 6º",
	weekPts: (pts: string): string => `${pts} pts na semana`,
	totalKm: "Km totais",
	totalKmValue: "2.418",
	season: "Temporada 3",
	weekly: "Desempenho semanal",
	weeklyUnit: "km por dia",
	achievements: "Conquistas",
	members: "Integrantes e funções",
	manage: "Gerenciar",
	bestFive: " · melhor 5K ",
	captain: "Capitão",
	// Função de quem não é capitão
	athlete: "Atleta",
	challenges: "Próximos desafios",
	challengeLabel: " km coletivos nesta semana",
	weekKm: " km na semana",
	// Iniciais dos dias, de segunda a domingo (gráfico da semana)
	weekDays: "STQQSSD",
	challengeValue: "182 / 250",
} as const;

export const TEAM_DETAILS_COPY = localize(TEAM_DETAILS_PT, TEAM_DETAILS_TRANSLATIONS);

// Altura de cada barra (px numa área de 110) de segunda a domingo
export const WEEK_BARS = [62, 78, 54, 90, 70, 96, 40] as const;
export const WEEK_AREA = 110;
export const WEEK_HIGHLIGHT = 5;

export const INVITE_LINK_BASE = "paceteam://invite/";

// Meta coletiva da semana: 50 km por vaga (5 x 5 = 250 km)
export const WEEKLY_KM_PER_MEMBER = 50;
