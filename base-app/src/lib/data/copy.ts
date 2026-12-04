import { localize } from "@/i18n";

import { DATA_TRANSLATIONS } from "./translations";

// Textos que os dados montam para a tela (títulos de corrida, datas, avisos).
// Português é a base; as outras línguas ficam em translations.ts. Valores que
// outras telas comparam como chave ("Capitão"/"Atleta" do role, grupos
// "Hoje"/"Esta semana" das notificações) NÃO passam por aqui.
export const DATA_PT = {
	weekdays: ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"],
	months: ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"],
	morning: "Corrida da manhã",
	afternoon: "Corrida da tarde",
	night: "Corrida da noite",
	today: "Hoje",
	yesterday: "Ontem",
	now: "agora",
	// "Sex, 9 out"
	dayDate: (weekday: string, day: number, month: string) => `${weekday}, ${String(day)} ${month}`,
	// "Desde mar 2026"
	since: (month: string, year: number) => `Desde ${month} ${String(year)}`,
	treadmill: " · Esteira",
	treadmillProof: " · Esteira · Comprovada",
	watch: " · Relógio",
	athlete: "Atleta",
	you: "Você",
	running: "correndo",
	// Notificação da disputa (Modo Virada)
	leads: (team: string, city: string) => `${team} lidera em ${city}`,
	viradaGap: (pts: number) => `Modo Virada: faltam ${String(pts)} pts`,
	rivalAhead: (rival: string) => `${rival} está logo à frente. Bora correr?`,
	// Modo Virada
	nowAt: (pos: number) => `Agora em ${String(pos)}º`,
	oneRun: (km: number) => `Uma corrida de ${String(km)} km resolve.`,
	teamKm: (km: number) => `${String(km)} km da equipe resolvem.`,
	aheadTitle: { start: "Vocês estão", highlight: "na frente!" },
	closingTitle: { start: "Estamos", highlight: "chegando" },
	scoreStart: "Placar",
	scoreTight: "apertado",
	scoreOpen: "em aberto",
	leading: "Na liderança",
	almost: "Quase lá",
	balanced: "Disputa equilibrada",
	chasing: "Em busca da virada",
	leadMsg: (lead: number, rival: string) => `${String(lead)} pts à frente dos ${rival}`,
	leadSub: (lead: number, pos: number) =>
		`+${String(lead)} pts à frente · ${String(pos)}º na cidade`,
	gapClose: (pts: number) => `Faltam só ${String(pts)} pts!`,
	gapFar: (pts: number) => `Faltam ${String(pts)} pts para ultrapassar`,
	week: (n: number) => `Semana ${String(n)}`,
	// Excluir corrida validada
	removeTitle: "Excluir corrida validada?",
	removeBody: "Os pontos dela saem da sua equipe no ranking.",
	removeCancel: "Cancelar",
	removeConfirm: "Excluir",
	// Selos da equipe
	badgeTop5: "Top 5",
	badgeStreak: "8 sem.",
	badgeKm: "1.000 km",
	badgeRecord: "Recorde",
	// Erros das funções de equipe
	errors: {
		alreadyInTeam: "Você já está em uma equipe. Saia dela antes.",
		teamFull: "A equipe já está completa.",
		teamNotFound: "Não encontramos essa equipe. Confira o código.",
		inviteNotFound: "Esse convite não está mais disponível.",
		noTeam: "Crie ou entre em uma equipe para convidar.",
		notCaptain: "Só o capitão pode editar a equipe.",
		notMember: "Essa pessoa não está mais na equipe.",
		teamTooSmall: "A equipe já tem mais integrantes que essa categoria. Escolha uma maior.",
		generic: "Não deu certo agora. Verifique a conexão e tente de novo.",
	},
} as const;

export const DATA_COPY = localize(DATA_PT, DATA_TRANSLATIONS);
