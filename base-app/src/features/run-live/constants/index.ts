import { localize } from "@/i18n";

import { RUN_LIVE_TRANSLATIONS } from "./translations";

// Textos em português (base); as outras línguas ficam em translations.ts
export const RUN_LIVE_PT = {
	backToMe: "Voltar para mim",
	solo: "Corrida livre",
	team: "Corrida em equipe",
	titleSolo: "Modo corrida",
	titleTeamStart: "Correndo",
	titleTeamHighlight: "juntos",
	teamRunning: "3 correndo com você",
	crewRunning: "do time correndo agora",
	onlineNow: " do time online agora",
	paused: "Pausada",
	total: "Tempo total",
	finish: "Finalizar",
	share: "Compartilhar",
	post: "Postar",
	pace: "Pace",
	speed: "km/h",
	pause: "Pausar",
	resume: "Retomar",
	confirmTitle: "Finalizar corrida?",
	confirmSave: "Finalizar e salvar",
	confirmKeep: "Continuar correndo",
	confirmBody: " em ",
	confirmNote: ". Os pontos contam após a verificação.",
	map: "Mapa",
} as const;

export const RUN_LIVE_COPY = localize(RUN_LIVE_PT, RUN_LIVE_TRANSLATIONS);
