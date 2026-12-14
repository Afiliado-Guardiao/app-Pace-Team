import { IRunMode } from "@/lib/run";
import { localize } from "@/i18n";

import {
	RUN_MODES_TRANSLATIONS,
	RUN_OPEN_TREADMILL_TRANSLATIONS,
	RUN_TOASTS_TRANSLATIONS,
	RUN_TRANSLATIONS,
} from "./translations";

// Textos em português (base); as outras línguas ficam em translations.ts
export const RUN_PT = {
	// Roleta da equipe (Jogar com a equipe)
	game: "Jogar com a equipe · roleta",
	gameLive: "Roleta rolando · entrar",
	titleStart: "Pronto para",
	titleHighlight: "correr?",
	subtitleSoloTeam: "Cada km soma pontos para ",
	subtitleSoloNoTeam: "Cada km fica no seu histórico. Entre numa equipe para pontuar.",
	subtitleTeam: "Corra junto com quem do time está online agora.",
	gpsSearching: "Procurando GPS…",
	gpsReady: "GPS pronto · ±",
	gpsDenied: "Localização desligada",
	// Esteira: sem GPS (passos do iPhone + distância do painel)
	treadmill: "Esteira",
	treadmillPill: "Esteira · sem GPS",
	subtitleTreadmill: "Sem GPS: o iPhone conta seus passos e no fim você confirma o painel.",
	map: "Mapa",
	start: "INICIAR",
	distance: "Distância",
	time: "Tempo",
	pace: "Pace",
	goalHint: "Ajuste dois valores e o terceiro é calculado. Toque no número para digitar.",
	onlineTitleSuffix: " do time online",
	onlineSub: "Com o app aberto ou correndo agora",
	onlineNone: "Ninguém do time online agora",
	onlineNoneSub: "Quem abrir o app aparece aqui",
	ready: "Prontos",
	startA11y: "Iniciar corrida",
	edit: (label: string) => `Editar ${label}`,
	decrease: (label: string) => `Diminuir ${label}`,
	increase: (label: string) => `Aumentar ${label}`,
	online: "online",
} as const;

export const RUN_COPY = localize(RUN_PT, RUN_TRANSLATIONS);

export const RUN_MODES_PT: readonly { mode: IRunMode; icon: string; label: string }[] = [
	{ mode: "free", icon: "infinity", label: "Livre" },
	{ mode: "dist", icon: "route", label: "Distância" },
	{ mode: "time", icon: "timer", label: "Tempo" },
	{ mode: "team", icon: "users", label: "Correr junto" },
];

export const RUN_MODES = localize(RUN_MODES_PT, RUN_MODES_TRANSLATIONS);

export const RUN_TOASTS_PT = {
	denied: {
		tone: "warning",
		title: "Precisamos da sua localização",
		message: "Ative em Ajustes → PACE TEAM → Localização → Durante o uso.",
	},
	error: {
		tone: "danger",
		title: "Não deu para iniciar o GPS",
		message: "Tente de novo em instantes.",
	},
} as const;

export const RUN_TOASTS = localize(RUN_TOASTS_PT, RUN_TOASTS_TRANSLATIONS);

// Corrida na esteira que ficou aberta (app fechado no meio): ao tocar em
// Corrida, aparecem as opções de sempre e esta pergunta
export const RUN_OPEN_TREADMILL_PT = {
	title: "Corrida na esteira aberta",
	body: "Você começou uma corrida na esteira e não terminou. Quer continuar ela ou descartar e escolher como correr?",
	keep: "Continuar na esteira",
	discard: "Descartar",
} as const;

export const RUN_OPEN_TREADMILL = localize(RUN_OPEN_TREADMILL_PT, RUN_OPEN_TREADMILL_TRANSLATIONS);
