import { IAiErrorCode } from "@/lib/supabase";
import { localize } from "@/i18n";

import {
	AI_CONSENT_TRANSLATIONS,
	AI_ERRORS_TRANSLATIONS,
	PACE_AI_TRANSLATIONS,
	SUGGESTIONS_TRANSLATIONS,
	VOICE_ERRORS_TRANSLATIONS,
	VOICE_SPEEDS_TRANSLATIONS,
} from "./translations";

// Textos da tela em português (base); as outras línguas ficam em translations.ts.
// As respostas da PACE AI vêm do servidor (não passam por aqui).

export const PACE_AI_PT = {
	title: "PACE AI",
	history: "Conversas",
	greeting: (name: string) =>
		name
			? `Oi, ${name}! Pergunta o que quiser das suas corridas.`
			: "Oi! Pergunta o que quiser das suas corridas.",
	weekTitle: "Sua semana",
	weekKm: "km",
	weekRuns: "corridas",
	weekPace: "pace médio",
	prevWeek: (km: string) => `Semana passada: ${km} km`,
	noRuns: "Nenhuma corrida nesta semana ainda. Bora sair para a primeira?",
	weeksLabel: "Últimas 8 semanas",
	suggestionsTitle: "Perguntas rápidas",
	placeholder: "Pergunte ao Buddy…",
	listening: "Estou ouvindo… pode falar",
	thinking: "Buddy está pensando",
	send: "Enviar pergunta",
	mic: "Falar com o Buddy",
	micStop: "Parar de ouvir",
	speakOn: "Ler as respostas em voz alta",
	speakOff: "Parar de ler as respostas",
	speed: "Velocidade da voz",
	listenAgain: "Ouvir",
	listenStop: "Parar",
	listenAgainLabel: "Ouvir esta resposta de novo",
	// O caminho muda por língua (a voz é a da língua escolhida no app)
	voiceTip:
		"Para a voz do Buddy ficar bem mais natural, baixe uma voz melhor no iPhone: Ajustes › Acessibilidade › Conteúdo Falado › Vozes › Português (Brasil) › Felipe (Aprimorada).",
	left: (n: number, limit: number) => `Restam ${String(n)} de ${String(limit)} perguntas hoje`,
	disclaimer:
		"A PACE AI usa só as corridas registradas no PACE TEAM. Não substitui médico nem treinador.",
	newChat: "Nova conversa",
	emptyHistory: "Suas conversas com o Buddy aparecem aqui.",
	remove: "Apagar conversa",
	close: "Fechar",
	// Prévia por link (não chama a IA)
	previewNumbers: (km: string, runs: string) =>
		`Nesta semana você já correu ${km} km em ${runs} corridas.`,
	previewReply: (numbers: string) =>
		`Isto é uma prévia. No app, eu respondo com as suas corridas de verdade. ${numbers}`,
} as const;

export const PACE_AI_COPY = localize(PACE_AI_PT, PACE_AI_TRANSLATIONS);

export const DAILY_LIMIT = 20;
export const MAX_QUESTION = 500;

// Perguntas rápidas (as do pedido do PACE TEAM PRO)
export const SUGGESTIONS_PT = [
	"Como foi minha semana de corrida?",
	"Estou evoluindo?",
	"Como posso melhorar meu pace?",
	"Qual foi minha melhor corrida?",
	"Quanto corri neste mês?",
	"O que devo focar na próxima semana?",
	"Quem da equipe correu menos esta semana?",
	"Como posso ajudar minha equipe a subir no ranking?",
] as const;

export const SUGGESTIONS = localize(SUGGESTIONS_PT, SUGGESTIONS_TRANSLATIONS);

// O que o atleta vê quando a PACE AI não consegue responder
export const AI_ERRORS_PT: Record<IAiErrorCode, { title: string; message: string }> = {
	limit: {
		title: "Limite do dia",
		message: "Você já fez as perguntas de hoje. Amanhã o Buddy volta com tudo!",
	},
	not_pro: {
		title: "PACE TEAM PRO",
		message: "A PACE AI é do Team Pro. Fale com o capitão da sua equipe.",
	},
	not_configured: {
		title: "PACE AI",
		message: "A PACE AI está sendo ligada. Tente de novo daqui a pouco.",
	},
	busy: {
		title: "PACE AI",
		message: "O Buddy está ocupado agora. Tente de novo em alguns segundos.",
	},
	offline: {
		title: "Sem internet",
		message: "Confira a sua conexão e tente de novo.",
	},
};

export const AI_ERRORS = localize(AI_ERRORS_PT, AI_ERRORS_TRANSLATIONS);

// Velocidade da leitura em voz alta (como no WhatsApp)
export const VOICE_SPEEDS_PT = [
	{ label: "1x", rate: 1.05 },
	{ label: "1,5x", rate: 1.4 },
	{ label: "2x", rate: 1.75 },
] as const;

export const VOICE_SPEEDS = localize(VOICE_SPEEDS_PT, VOICE_SPEEDS_TRANSLATIONS);

export const VOICE_ERRORS_PT = {
	denied: {
		title: "Microfone",
		message: "Libere o microfone e o reconhecimento de fala nos Ajustes do iPhone.",
	},
	unavailable: {
		title: "Voz",
		message: "A conversa por voz não está disponível neste aparelho.",
	},
} as const;

export const VOICE_ERRORS = localize(VOICE_ERRORS_PT, VOICE_ERRORS_TRANSLATIONS);

// Permissão antes do primeiro uso (regra 5.1.2(i) da Apple: dados para IA de
// outra empresa só com o atleta sabendo o quê, para quem e concordando)
export const AI_CONSENT_PT = {
	title: "Antes de conversar com o Buddy",
	lead: "Para responder, a PACE AI envia para a Anthropic, empresa que faz a IA Claude:",
	items: [
		"a sua pergunta e as mensagens desta conversa;",
		"o resumo das suas corridas no PACE TEAM, inclusive as que vieram do relógio pelo app Saúde (distância, tempo, ritmo e datas), e o seu primeiro nome;",
		"o nome e os km da sua equipe e dos colegas, que vocês já veem dentro da equipe.",
	],
	use: "Esses dados servem só para gerar a resposta: a Anthropic não usa para treinar a IA nem para publicidade. Percurso GPS, batimentos e e-mail não são enviados. As conversas ficam salvas na sua conta e você pode apagar quando quiser.",
	privacy: "Ver a Política de Privacidade",
	accept: "Concordo, vamos conversar",
	decline: "Agora não",
} as const;

export const AI_CONSENT_COPY = localize(AI_CONSENT_PT, AI_CONSENT_TRANSLATIONS);
