import type { ICopyTranslations } from "@/i18n";

import type { RANKING_PT, RANKING_RULES_PT, RANKING_SCOPES_PT } from "./index";

export const RANKING_TRANSLATIONS: ICopyTranslations<typeof RANKING_PT> = {
	"en-US": {
		title: "Ranking",
		week: "Week 42 · closes in 2d 14h",
		rules: "Rules",
		city: "Your city",
		worldTitle: "World ranking coming soon",
		worldBody: "We'll turn it on when there are enough teams in other countries.",
		rulesTitle: "How we score",
		rulesOk: "Got it",
		weekPrefix: "Week ",
		closesIn: " · closes in ",
		emptyTitle: "No teams in this category yet",
		emptyBody:
			"Create your team or invite friends: the first runs of the week already put you in the ranking.",
		toMap: "See on map",
		map: {
			list: "See as list",
			rules: "How we score",
			top: "Go to the summit",
			mine: "My team",
			more: "teams",
		},
		card: {
			mine: "· your team",
			top: "At the top of the mountain.",
			open: "See team",
			missing: "Need",
			pts: "pts",
			toPass: "to pass",
		},
	},
	"es-ES": {
		title: "Clasificación",
		week: "Semana 42 · cierra en 2d 14h",
		rules: "Reglas",
		city: "Tu ciudad",
		worldTitle: "Clasificación mundial muy pronto",
		worldBody: "La activaremos cuando haya suficientes equipos en otros países.",
		rulesTitle: "Cómo puntuamos",
		rulesOk: "Entendido",
		weekPrefix: "Semana ",
		closesIn: " · cierra en ",
		emptyTitle: "Aún no hay equipos en esta categoría",
		emptyBody:
			"Crea tu equipo o invita a amigos: las primeras carreras de la semana ya os ponen en la clasificación.",
		toMap: "Ver en el mapa",
		map: {
			list: "Ver en lista",
			rules: "Cómo puntuamos",
			top: "Ir a la cima",
			mine: "Mi equipo",
			more: "equipos",
		},
		card: {
			mine: "· tu equipo",
			top: "En la cima de la montaña.",
			open: "Ver equipo",
			missing: "Faltan",
			pts: "pts",
			toPass: "para pasar a",
		},
	},
	"fr-FR": {
		title: "Classement",
		week: "Semaine 42 · se termine dans 2j 14h",
		rules: "Règles",
		city: "Votre ville",
		worldTitle: "Classement mondial bientôt",
		worldBody: "Nous l'activerons quand il y aura assez d'équipes dans d'autres pays.",
		rulesTitle: "Comment on compte les points",
		rulesOk: "Compris",
		weekPrefix: "Semaine ",
		closesIn: " · se termine dans ",
		emptyTitle: "Aucune équipe dans cette catégorie pour l'instant",
		emptyBody:
			"Créez votre équipe ou invitez des amis : les premières courses de la semaine vous placent déjà au classement.",
		toMap: "Voir sur la carte",
		map: {
			list: "Voir en liste",
			rules: "Comment on compte les points",
			top: "Aller au sommet",
			mine: "Mon équipe",
			more: "équipes",
		},
		card: {
			mine: "· votre équipe",
			top: "Au sommet de la montagne.",
			open: "Voir l'équipe",
			missing: "Encore",
			pts: "pts",
			toPass: "pour dépasser",
		},
	},
	"de-DE": {
		title: "Rangliste",
		week: "Woche 42 · endet in 2T 14h",
		rules: "Regeln",
		city: "Deine Stadt",
		worldTitle: "Weltrangliste bald verfügbar",
		worldBody: "Wir schalten sie frei, sobald es genug Teams in anderen Ländern gibt.",
		rulesTitle: "So zählen wir",
		rulesOk: "Verstanden",
		weekPrefix: "Woche ",
		closesIn: " · endet in ",
		emptyTitle: "Noch keine Teams in dieser Kategorie",
		emptyBody:
			"Erstelle dein Team oder lade Freunde ein: Die ersten Läufe der Woche bringen euch schon in die Rangliste.",
		toMap: "Auf der Karte ansehen",
		map: {
			list: "Als Liste ansehen",
			rules: "So zählen wir",
			top: "Zum Gipfel",
			mine: "Mein Team",
			more: "Teams",
		},
		card: {
			mine: "· dein Team",
			top: "Auf dem Gipfel des Bergs.",
			open: "Team ansehen",
			missing: "Noch",
			pts: "Pkt.",
			toPass: "bis zum Überholen von",
		},
	},
	"it-IT": {
		title: "Classifica",
		week: "Settimana 42 · chiude tra 2g 14h",
		rules: "Regole",
		city: "La tua città",
		worldTitle: "Classifica mondiale in arrivo",
		worldBody: "La attiveremo quando ci saranno abbastanza squadre in altri paesi.",
		rulesTitle: "Come assegniamo i punti",
		rulesOk: "Ho capito",
		weekPrefix: "Settimana ",
		closesIn: " · chiude tra ",
		emptyTitle: "Ancora nessuna squadra in questa categoria",
		emptyBody:
			"Crea la tua squadra o invita gli amici: le prime corse della settimana vi mettono già in classifica.",
		toMap: "Vedi sulla mappa",
		map: {
			list: "Vedi come lista",
			rules: "Come assegniamo i punti",
			top: "Vai in vetta",
			mine: "La mia squadra",
			more: "squadre",
		},
		card: {
			mine: "· la tua squadra",
			top: "In vetta alla montagna.",
			open: "Vedi squadra",
			missing: "Mancano",
			pts: "pt",
			toPass: "per superare",
		},
	},
};

// Mesma ordem de RANKING_SCOPES_PT: cidade, região, estado, país
export const RANKING_SCOPES_TRANSLATIONS: ICopyTranslations<typeof RANKING_SCOPES_PT> = {
	"en-US": ["City", "Region", "State", "Country"],
	"es-ES": ["Ciudad", "Región", "Estado", "País"],
	"fr-FR": ["Ville", "Région", "État", "Pays"],
	"de-DE": ["Stadt", "Region", "Bundesland", "Land"],
	"it-IT": ["Città", "Area", "Regione", "Paese"],
};

export const RANKING_RULES_TRANSLATIONS: ICopyTranslations<typeof RANKING_RULES_PT> = {
	"en-US": [
		{ text: "8 pts per verified km, up to 20 km per run." },
		{ text: "Week runs from Monday 00:00 to Sunday 23:59." },
		{ text: "Only full teams enter the championship, against teams of the same size." },
		{ text: "Runs are checked for GPS, pace and sensors." },
	],
	"es-ES": [
		{ text: "8 pts por km validado, hasta 20 km por carrera." },
		{ text: "Semana de lunes 00:00 a domingo 23:59." },
		{
			text: "Solo los equipos completos entran en el campeonato, contra equipos del mismo tamaño.",
		},
		{ text: "Las carreras pasan por verificación de GPS, ritmo y sensores." },
	],
	"fr-FR": [
		{ text: "8 pts par km validé, jusqu'à 20 km par course." },
		{ text: "Semaine du lundi 00:00 au dimanche 23:59." },
		{
			text: "Seules les équipes complètes entrent dans le championnat, contre des équipes de même taille.",
		},
		{ text: "Les courses sont vérifiées : GPS, allure et capteurs." },
	],
	"de-DE": [
		{ text: "8 Pkt. pro gültigem km, bis zu 20 km pro Lauf." },
		{ text: "Woche von Montag 00:00 bis Sonntag 23:59." },
		{ text: "Nur vollständige Teams treten in der Meisterschaft an, gegen gleich große Teams." },
		{ text: "Läufe werden auf GPS, Pace und Sensoren geprüft." },
	],
	"it-IT": [
		{ text: "8 pt per km valido, fino a 20 km per corsa." },
		{ text: "Settimana da lunedì 00:00 a domenica 23:59." },
		{
			text: "Solo le squadre complete entrano nel campionato, contro squadre della stessa dimensione.",
		},
		{ text: "Le corse vengono verificate per GPS, passo e sensori." },
	],
};
