import { localize } from "@/i18n";

import { RUN_SUMMARY_TRANSLATIONS, RUN_SUMMARY_TREADMILL_TRANSLATIONS } from "./translations";

// Resultado de exemplo quando não há corrida recente (prévia e histórico)
export const FALLBACK_RESULT = { seconds: 3252, km: 10.58 } as const;
// Pontos provisórios por km (protótipo; a regra final vem do backend)
export const POINTS_PER_KM = 8.1;

// Textos em português (base); as outras línguas ficam em translations.ts
export const RUN_SUMMARY_PT = {
	titleDone: "Corrida concluída",
	titleDetail: "Detalhes da corrida",
	share: "Compartilhar",
	post: "Postar",
	demoMeta: "Hoje · 06:42 · Parque Ibirapuera",
	today: "Hoje · ",
	morning: "Corrida da manhã",
	afternoon: "Corrida da tarde",
	night: "Corrida da noite",
	distance: "Distância",
	totalTime: "Tempo total",
	avgPace: "Pace médio",
	avgSpeed: "Velocidade média",
	pointsConfirmed: "Pontos confirmados",
	pointsPending: "Pontos provisórios",
	validated: "Validada",
	reviewing: "Em análise",
	invalid: "Não validada",
	noteInvalid:
		"Distância, tempo ou ritmo fora do padrão de corrida: esta não pontua. Corridas a partir de 1 min e 100 m, até 25 km/h.",
	saveError: "Não deu para salvar agora. Toque em Salvar corrida para tentar de novo.",
	noteValid: "Corrida verificada. Pontos somados para você e para a sua equipe.",
	notePending: "Verificamos GPS, ritmo e sensores antes de somar ao ranking. Leva até 10 minutos.",
	splits: "Parciais",
	save: "Salvar corrida",
	details: "Ver detalhes",
	groupTitle: "Corrida da equipe",
	groupRanOf: " de ",
	groupRanSuffix: " correram",
	groupDistance: "Distância da equipe",
	points: "Pontos",
	members: "Integrantes",
	membersHint: "km · pace",
	you: "Você",
	whoRan: "Quem correu",
	running: "correndo",
	inTime: "em",
	groupNote: "Pontos de cada integrante passam por verificação antes de entrar no ranking.",
	pts: "pts",
} as const;

export const RUN_SUMMARY_COPY = localize(RUN_SUMMARY_PT, RUN_SUMMARY_TRANSLATIONS);

// Corrida na esteira: o painel do desenho e o pop-up do selo no fim
export const RUN_SUMMARY_TREADMILL_PT = {
	time: "Tempo",
	pace: "Pace",
	provenTitle: "Corrida comprovada!",
	provenBody: "A foto do painel garantiu o selo. Agora é só compartilhar ou postar a sua esteira.",
	title: "Corrida na esteira salva",
	body: "Sem a foto do painel ela fica sem o selo de comprovada. Na próxima, fotografe o painel no fim.",
	ok: "OK",
} as const;

export const RUN_SUMMARY_TREADMILL = localize(
	RUN_SUMMARY_TREADMILL_PT,
	RUN_SUMMARY_TREADMILL_TRANSLATIONS,
);
