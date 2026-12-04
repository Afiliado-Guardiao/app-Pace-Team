import type { ICopyTranslations } from "@/i18n";

import type { NOTIFICATION_PREFS_PT, NOTIFICATION_TOASTS_PT, NOTIFICATIONS_PT } from "./index";

// "Hoje" / "Esta semana" são as chaves dos grupos que vêm dos dados
const groupOf =
	(today: string, week: string) =>
	(group: string): string =>
		group === "Hoje" ? today : week;

export const NOTIFICATIONS_TRANSLATIONS: ICopyTranslations<typeof NOTIFICATIONS_PT> = {
	"en-US": {
		title: "Notifications",
		unread: " unread",
		markAll: "Mark all as read",
		accept: "Accept",
		decline: "Decline",
		prefsTitle: "Preferences",
		save: "Save",
		empty:
			"Nothing new here. Team runs, overtakes, invites and completed challenges show up in this list.",
		groupLabel: groupOf("Today", "This week"),
	},
	"es-ES": {
		title: "Notificaciones",
		unread: " sin leer",
		markAll: "Marcar todas como leídas",
		accept: "Aceptar",
		decline: "Rechazar",
		prefsTitle: "Preferencias",
		save: "Guardar",
		empty:
			"Nada nuevo por aquí. Las carreras del equipo, adelantamientos, invitaciones y retos completados aparecen en esta lista.",
		groupLabel: groupOf("Hoy", "Esta semana"),
	},
	"fr-FR": {
		title: "Notifications",
		unread: " non lues",
		markAll: "Tout marquer comme lu",
		accept: "Accepter",
		decline: "Refuser",
		prefsTitle: "Préférences",
		save: "Enregistrer",
		empty:
			"Rien de nouveau ici. Les courses de l'équipe, les dépassements, les invitations et les défis terminés apparaissent dans cette liste.",
		groupLabel: groupOf("Aujourd'hui", "Cette semaine"),
	},
	"de-DE": {
		title: "Benachrichtigungen",
		unread: " ungelesen",
		markAll: "Alle als gelesen markieren",
		accept: "Annehmen",
		decline: "Ablehnen",
		prefsTitle: "Einstellungen",
		save: "Speichern",
		empty:
			"Hier gibt's nichts Neues. Läufe des Teams, Überholungen, Einladungen und abgeschlossene Challenges erscheinen in dieser Liste.",
		groupLabel: groupOf("Heute", "Diese Woche"),
	},
	"it-IT": {
		title: "Notifiche",
		unread: " non lette",
		markAll: "Segna tutte come lette",
		accept: "Accetta",
		decline: "Rifiuta",
		prefsTitle: "Preferenze",
		save: "Salva",
		empty:
			"Niente di nuovo qui. Corse della squadra, sorpassi, inviti e sfide completate compaiono in questa lista.",
		groupLabel: groupOf("Oggi", "Questa settimana"),
	},
};

// Mesmas preferências, na mesma ordem (só o rótulo muda)
export const NOTIFICATION_PREFS_TRANSLATIONS: ICopyTranslations<typeof NOTIFICATION_PREFS_PT> = {
	"en-US": [
		{ label: "Ranking changes" },
		{ label: "Team invites" },
		{ label: "Members' runs" },
		{ label: "New challenges" },
		{ label: "Weekly results" },
	],
	"es-ES": [
		{ label: "Cambios en la clasificación" },
		{ label: "Invitaciones a equipos" },
		{ label: "Carreras de los miembros" },
		{ label: "Nuevos retos" },
		{ label: "Resultado semanal" },
	],
	"fr-FR": [
		{ label: "Changements au classement" },
		{ label: "Invitations d'équipe" },
		{ label: "Courses des membres" },
		{ label: "Nouveaux défis" },
		{ label: "Résultat de la semaine" },
	],
	"de-DE": [
		{ label: "Änderungen in der Rangliste" },
		{ label: "Team-Einladungen" },
		{ label: "Läufe der Mitglieder" },
		{ label: "Neue Challenges" },
		{ label: "Wochenergebnis" },
	],
	"it-IT": [
		{ label: "Cambi in classifica" },
		{ label: "Inviti nelle squadre" },
		{ label: "Corse dei membri" },
		{ label: "Nuove sfide" },
		{ label: "Risultato settimanale" },
	],
};

export const NOTIFICATION_TOASTS_TRANSLATIONS: ICopyTranslations<typeof NOTIFICATION_TOASTS_PT> = {
	"en-US": {
		accepted: { title: "Invite accepted" },
		acceptedPrefix: "Now you run with ",
		declined: { title: "Invite declined" },
	},
	"es-ES": {
		accepted: { title: "Invitación aceptada" },
		acceptedPrefix: "Ahora corres con ",
		declined: { title: "Invitación rechazada" },
	},
	"fr-FR": {
		accepted: { title: "Invitation acceptée" },
		acceptedPrefix: "Vous courez maintenant avec ",
		declined: { title: "Invitation refusée" },
	},
	"de-DE": {
		accepted: { title: "Einladung angenommen" },
		acceptedPrefix: "Jetzt läufst du mit ",
		declined: { title: "Einladung abgelehnt" },
	},
	"it-IT": {
		accepted: { title: "Invito accettato" },
		acceptedPrefix: "Ora corri con ",
		declined: { title: "Invito rifiutato" },
	},
};
