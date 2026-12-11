import { localize } from "@/i18n";

import { TREADMILL_TRANSLATIONS } from "./translations";

// Textos em português (base); as outras línguas ficam em translations.ts
export const TREADMILL_PT = {
	title: "ESTEIRA",
	total: "Tempo total",
	paused: "Pausado",
	steps: "passos",
	estimate: "pelos seus passos",
	noMotion:
		"Sem acesso a Movimento e Condicionamento: libere em Ajustes → PACE TEAM para contar os passos.",
	pause: "Pausar",
	resume: "Continuar",
	finish: "Terminar",
	back: "Voltar",
	leaveTitle: "Sair da esteira?",
	leaveBody: "Esta corrida na esteira não será salva. Você volta para escolher outro jeito de correr.",
	leaveConfirm: "Sair sem salvar",
	leaveCancel: "Continuar correndo",
	confirmTitle: "Quanto marcou a esteira?",
	confirmSub: "Olhe o painel da esteira e digite a distância.",
	kmLabel: "Distância do painel (km)",
	kmPlaceholder: "Ex.: 5,20",
	kmHint: (max: string, estimate: string): string =>
		`Até ${max} km (pelos seus passos: ${estimate} km)`,
	kmEmpty: "Digite a distância que aparece no painel.",
	kmTooFar: (max: string): string => `Pelos seus passos, o máximo é ${max} km. Confira o painel.`,
	photo: "Tirar foto do painel",
	photoGallery: "Escolher da galeria",
	photoChange: "Trocar a foto",
	photoDone: "Foto do painel pronta",
	verifiedNote:
		"Com a foto do painel, sua corrida ganha o selo Comprovada para a equipe e os adversários.",
	pointsNote:
		"Esteira sem relógio vale metade dos pontos. Com Apple Watch ou outro relógio, vale pontos cheios.",
	save: "Salvar corrida",
	saving: "Salvando…",
} as const;

export const TREADMILL_COPY = localize(TREADMILL_PT, TREADMILL_TRANSLATIONS);
