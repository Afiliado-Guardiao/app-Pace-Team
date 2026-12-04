import { localize } from "@/i18n";

import { RUN_REVIEW_TRANSLATIONS, RUN_STATUS_BADGE_TRANSLATIONS } from "./translations";

// Textos em português (base); as outras línguas ficam em translations.ts
export const RUN_REVIEW_PT = {
	title: "Corrida com o Buddy",
	// Corrida que chegou do relógio (app Saúde)
	watchTitle: "Corrida do relógio",
	close: "Fechar",
	distance: "Distância",
	time: "Tempo",
	pace: "Pace",
	speed: "Velocidade",
	team: "Ficha da equipe",
	best: "Melhor desempenho",
	you: "Você",
	validate: "Validar corrida",
	understood: "Entendi",
	discard: "Descartar",
	share: "Compartilhar",
	post: "Postar",
	confirmTitle: "Descartar esta corrida?",
	confirmBody: "Ela sai do histórico e os pontos não contam para você nem para a equipe.",
	confirmYes: "Sim, descartar",
	confirmNo: "Voltar",
	invalidNote: "Corrida curta demais para pontuar (mínimo 1 minuto e 100 m).",
	pts: "pts",
} as const;

export const RUN_REVIEW_COPY = localize(RUN_REVIEW_PT, RUN_REVIEW_TRANSLATIONS);

export const RUN_STATUS_BADGE_PT = {
	valid: { tone: "success", label: "Validada" },
	pending: { tone: "warning", label: "Em análise" },
	invalid: { tone: "danger", label: "Não validada" },
} as const;

export const RUN_STATUS_BADGE = localize(RUN_STATUS_BADGE_PT, RUN_STATUS_BADGE_TRANSLATIONS);

// Só avisa corridas recentes (as antigas não aparecem do nada)
export const REVIEW_WINDOW_MS = 12 * 60 * 60 * 1000;
