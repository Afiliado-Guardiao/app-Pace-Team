import { localize } from "@/i18n";

import {
	NOTIFICATION_PREFS_TRANSLATIONS,
	NOTIFICATION_TOASTS_TRANSLATIONS,
	NOTIFICATIONS_TRANSLATIONS,
} from "./translations";

// Textos em português (base); as outras línguas ficam em translations.ts
export const NOTIFICATIONS_PT = {
	title: "Notificações",
	unread: " não lidas",
	markAll: "Marcar todas como lidas",
	accept: "Aceitar",
	decline: "Recusar",
	prefsTitle: "Preferências",
	save: "Salvar",
	empty:
		"Nada novo por aqui. Corridas do time, ultrapassagens, convites e desafios concluídos aparecem nesta lista.",
	// Título de cada grupo (a chave do grupo vem em português dos dados)
	groupLabel: (group: string): string => group,
} as const;

export const NOTIFICATIONS_COPY = localize(NOTIFICATIONS_PT, NOTIFICATIONS_TRANSLATIONS);

// Chaves dos grupos (iguais às que os dados mandam); o título sai de groupLabel
export const NOTIFICATION_GROUPS = ["Hoje", "Esta semana"] as const;

export const NOTIFICATION_PREFS_PT = [
	{ label: "Mudanças no ranking", on: true },
	{ label: "Convites para equipes", on: true },
	{ label: "Corridas dos integrantes", on: true },
	{ label: "Novos desafios", on: false },
	{ label: "Resultado semanal", on: true },
] as const;

export const NOTIFICATION_PREFS = localize(NOTIFICATION_PREFS_PT, NOTIFICATION_PREFS_TRANSLATIONS);

export const NOTIFICATION_TOASTS_PT = {
	accepted: {
		tone: "success",
		title: "Convite aceito",
		message: "",
	},
	acceptedPrefix: "Agora você corre com ",
	declined: { tone: "info", title: "Convite recusado" },
} as const;

export const NOTIFICATION_TOASTS = localize(
	NOTIFICATION_TOASTS_PT,
	NOTIFICATION_TOASTS_TRANSLATIONS,
);
