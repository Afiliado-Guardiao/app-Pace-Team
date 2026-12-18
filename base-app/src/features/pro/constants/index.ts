import { localize, localizeWithAndroid } from "@/i18n";

import { PRO_ANDROID, PRO_TOASTS_ANDROID } from "./android";
import {
	PRO_PILLARS_TRANSLATIONS,
	PRO_STATUS_TRANSLATIONS,
	PRO_TOASTS_TRANSLATIONS,
	PRO_TRANSLATIONS,
} from "./translations";

// Textos em português (base); as outras línguas ficam em translations.ts
export const PRO_PT = {
	back: "Voltar",
	backToApp: "Voltar ao app",
	badge: "PACE TEAM PRO",
	titleStart: "Você lidera.",
	titleHighlight: "Sua equipe evolui junto.",
	subtitle:
		"O PACE TEAM continua grátis. O Team Pro libera recursos avançados para até 10 integrantes da equipe, com uma assinatura só.",
	fair: "O Pro não compra pontos, km nem posição no ranking. Lá, todo mundo corre igual.",
	plansTitle: "Uma assinatura, a equipe inteira",
	plansSub: "Até 10 integrantes, capitão incluso. Sem cobrança por pessoa.",
	monthly: "Mensal",
	annual: "Anual",
	perMonth: "/mês",
	perYear: "/ano",
	annualEquivalent: " por mês",
	save: "Economize ",
	trialSuffix: " grátis",
	subscribe: "Tornar minha equipe PRO · ",
	startTrial: "Começar teste grátis",
	confirming: "Confirmando com a Apple…",
	restore: "Restaurar compras",
	terms: "Termos de Uso",
	privacy: "Política de Privacidade",
	cancelAnytime: "Cancele quando quiser. O PACE TEAM continua grátis.",
	legal:
		"A cobrança é feita na sua conta Apple ao confirmar a compra. A assinatura libera o Team Pro para até 10 integrantes da equipe de quem assina e renova automaticamente pelo mesmo valor, a menos que seja cancelada pelo menos 24 horas antes do fim do período. Cancele quando quiser em Ajustes › [seu nome] › Assinaturas.",
	trialLegal: " Ao fim do teste grátis a assinatura é cobrada, salvo cancelamento antes.",
	loadError: "Não deu para carregar os planos. Verifique a internet.",
	retry: "Tentar de novo",
	doneTitle: "Sua equipe agora é PRO!",
	doneBody:
		"A Apple confirmou. Os integrantes da equipe já podem usar o PACE AI, o Buddy Studio, o Team Analytics e o PACE Hydration.",
	doneCta: "Bora!",
} as const;

export const PRO_COPY = localizeWithAndroid(PRO_PT, PRO_TRANSLATIONS, PRO_ANDROID);

// Cartão de status: o que muda para cada situação do atleta
export const PRO_STATUS_PT = {
	noTeamTitle: "O Team Pro é da equipe",
	noTeamBody:
		"Assine aqui e depois monte a sua equipe: uma assinatura vale para você e mais 9 pessoas.",
	soloProTitle: "Você já é PRO",
	soloProBody:
		"Agora monte a sua equipe e convide até 9 pessoas: a assinatura passa a valer para elas também.",
	noTeamCta: "Criar minha equipe",
	proTitle: " é PRO",
	covered: " de 10 integrantes com o Pro",
	youPay: "Você é quem assina.",
	paidBy: "Assinado por ",
	until: "Vale até ",
	manage: "Gerenciar assinatura",
	overTitle: "As 10 vagas Pro estão ocupadas",
	overBody:
		"Sua equipe é PRO, mas o Team Pro cobre 10 integrantes pela ordem de entrada. Você segue no Free, com tudo de corrida e ranking liberado.",
	memberTitle: "A equipe ainda não é PRO",
	memberBody:
		"Você mesmo pode assinar o Team Pro aqui embaixo e liberar para até 10 da equipe. Ou avise o capitão.",
	memberCta: "Avisar o capitão",
	memberShare:
		"Capitão, bora tornar nossa equipe PRO no PACE TEAM? Uma assinatura libera o PACE AI, o Buddy Studio, o Team Analytics e o PACE Hydration para até 10 de nós.",
	linkTitle: "Você já tem o Team Pro",
	linkBodyFree: "Sua assinatura está sem equipe. Ligue ela à equipe que você capitaneia agora.",
	linkBodyOther: "Ela está ligada à ",
	linkBodyOtherEnd: ". Se trouxer para esta equipe, a outra perde o Pro na hora.",
	linkCta: "Usar nesta equipe",
} as const;

export const PRO_STATUS_COPY = localize(PRO_STATUS_PT, PRO_STATUS_TRANSLATIONS);

export const PRO_TOASTS_PT = {
	restored: { tone: "success", icon: "check-circle-2", title: "Compras restauradas" },
	nothingToRestore: {
		tone: "info",
		icon: "info",
		title: "Nenhuma assinatura encontrada",
		message: "Confira se está usando a mesma conta Apple da compra.",
	},
	pending: {
		tone: "info",
		icon: "clock",
		title: "Compra feita!",
		message: "A confirmação da Apple pode levar alguns minutos. A equipe vira PRO sozinha.",
	},
	linked: { tone: "success", icon: "crown", title: "Assinatura ligada a esta equipe" },
	error: { tone: "danger", icon: "alert-circle", title: "Não deu certo agora. Tente de novo." },
} as const;

export const PRO_TOASTS = localizeWithAndroid(
	PRO_TOASTS_PT,
	PRO_TOASTS_TRANSLATIONS,
	PRO_TOASTS_ANDROID,
);

// Os quatro pilares do Team Pro
export const PRO_PILLARS_PT = [
	{
		id: "ai",
		icon: "sparkles",
		title: "PACE AI",
		text: "O Buddy analisa suas corridas, responde por texto ou voz e ajuda cada um a evoluir.",
	},
	{
		id: "studio",
		icon: "palette",
		title: "PACE BUDDY STUDIO",
		text: "Skins, efeitos e visuais exclusivos para o Buddy. O que você ganha correndo continua seu.",
	},
	{
		id: "analytics",
		icon: "chart-column",
		title: "PACE TEAM ANALYTICS",
		text: "Relatórios do desempenho coletivo: evolução, participação e quanto falta para a rival.",
	},
	{
		id: "hydration",
		icon: "droplets",
		title: "PACE HYDRATION",
		text: "Sua hidratação acompanha seu ritmo. Orientações personalizadas para sua rotina e suas corridas.",
	},
] as const;

export const PRO_PILLARS = localize(PRO_PILLARS_PT, PRO_PILLARS_TRANSLATIONS);
