import type { ICopyTranslations } from "@/i18n";

import type { ANALYTICS_INSIGHTS_PT, ANALYTICS_PREVIEW_PT, ANALYTICS_PT } from "./index";

// Ordinal em inglês: 1st, 2nd, 3rd, 4th, 11th, 21st…
const enOrdinal = (n: number): string => {
	const tens = n % 100;
	if (tens >= 11 && tens <= 13) return `${String(n)}th`;
	const suffixes: Record<number, string> = { 1: "st", 2: "nd", 3: "rd" };
	const suffix = suffixes[n % 10] ?? "th";
	return `${String(n)}${suffix}`;
};

// Ordinal em francês: 1er, 2e, 3e…
const frOrdinal = (n: number): string => (n === 1 ? "1er" : `${String(n)}e`);

export const ANALYTICS_TRANSLATIONS: ICopyTranslations<typeof ANALYTICS_PT> = {
	"en-US": {
		weekLabel: "THIS WEEK",
		vsLast: " vs last week",
		ran: " ran",
		of: " of ",
		position: (n) => `${enOrdinal(n)} in the city`,
		rankPos: (n) => enOrdinal(n),
		weeksTitle: "Last 8 weeks",
		weeksSub: "Team kilometers per week",
		rankTitle: "Ranking position",
		rankSub: "In your city and category, week by week",
		periodTitle: "Last 4 weeks",
		periodPrev: "4 weeks before",
		rivalTitle: "This week's battle",
		rivalBehind: "",
		rivalBehindEnd: " to go to catch ",
		rivalAhead: "You're ",
		rivalAheadEnd: " ahead of ",
		rivalNone: "No team in your city and category to compete with yet.",
		membersTitle: "Members",
		membersSub: "Km this week · days with a run",
		consistent: "Most consistent",
		needsHelp: "Needs a boost",
		you: " (you)",
		daysWeek: " days",
		insightsTitle: "Highlights",
		fair: "Read-only: Analytics shows the numbers, it doesn't change points or ranking.",
		errorTitle: "Couldn't load right now",
		errorBody: "Check your internet and try again.",
		retry: "Try again",
		previewTitle: "Your team's reports",
		previewBody:
			"With Team Pro, these reports show your team's real numbers, updated after every run.",
		previewCta: "See my team's reports",
	},
	"es-ES": {
		weekLabel: "ESTA SEMANA",
		vsLast: " vs semana pasada",
		ran: " corrieron",
		of: " de ",
		position: (n) => `${String(n)}.º en la ciudad`,
		rankPos: (n) => `${String(n)}.º`,
		weeksTitle: "Últimas 8 semanas",
		weeksSub: "Kilómetros del equipo por semana",
		rankTitle: "Puesto en la clasificación",
		rankSub: "En tu ciudad y categoría, semana a semana",
		periodTitle: "Últimas 4 semanas",
		periodPrev: "4 semanas antes",
		rivalTitle: "Duelo de la semana",
		rivalBehind: "Faltan ",
		rivalBehindEnd: " para alcanzar a ",
		rivalAhead: "Vais ",
		rivalAheadEnd: " por delante de ",
		rivalNone: "Aún no hay ningún equipo de tu ciudad y categoría con quien competir.",
		membersTitle: "Miembros",
		membersSub: "Km de la semana · días con carrera",
		consistent: "Más constante",
		needsHelp: "Necesita un empujón",
		you: " (tú)",
		daysWeek: " días",
		insightsTitle: "Destacados",
		fair: "Solo lectura: Analytics muestra los números, no cambia puntos ni clasificación.",
		errorTitle: "No se pudo cargar ahora",
		errorBody: "Revisa tu internet e inténtalo de nuevo.",
		retry: "Intentar de nuevo",
		previewTitle: "Los informes de tu equipo",
		previewBody:
			"Con Team Pro, estos informes muestran los números reales de tu equipo, actualizados en cada carrera.",
		previewCta: "Ver los informes de mi equipo",
	},
	"fr-FR": {
		weekLabel: "CETTE SEMAINE",
		vsLast: " vs semaine dernière",
		ran: " ont couru",
		of: " sur ",
		position: (n) => `${frOrdinal(n)} de la ville`,
		rankPos: (n) => frOrdinal(n),
		weeksTitle: "8 dernières semaines",
		weeksSub: "Kilomètres de l'équipe par semaine",
		rankTitle: "Place au classement",
		rankSub: "Dans votre ville et catégorie, semaine après semaine",
		periodTitle: "4 dernières semaines",
		periodPrev: "4 semaines avant",
		rivalTitle: "Duel de la semaine",
		rivalBehind: "Encore ",
		rivalBehindEnd: " pour rattraper ",
		rivalAhead: "Vous avez ",
		rivalAheadEnd: " d'avance sur ",
		rivalNone: "Aucune équipe de votre ville et catégorie à affronter pour l'instant.",
		membersTitle: "Membres",
		membersSub: "Km de la semaine · jours avec course",
		consistent: "Le plus régulier",
		needsHelp: "A besoin d'un coup de pouce",
		you: " (vous)",
		daysWeek: " jours",
		insightsTitle: "Points forts",
		fair: "Lecture seule : Analytics montre les chiffres, sans changer les points ni le classement.",
		errorTitle: "Chargement impossible pour l'instant",
		errorBody: "Vérifiez votre connexion et réessayez.",
		retry: "Réessayer",
		previewTitle: "Les rapports de votre équipe",
		previewBody:
			"Avec Team Pro, ces rapports affichent les vrais chiffres de votre équipe, mis à jour à chaque course.",
		previewCta: "Voir les rapports de mon équipe",
	},
	"de-DE": {
		weekLabel: "DIESE WOCHE",
		vsLast: " ggü. letzter Woche",
		ran: " sind gelaufen",
		of: " von ",
		position: (n) => `Platz ${String(n)} in der Stadt`,
		rankPos: (n) => `${String(n)}.`,
		weeksTitle: "Letzte 8 Wochen",
		weeksSub: "Team-Kilometer pro Woche",
		rankTitle: "Platz in der Rangliste",
		rankSub: "In deiner Stadt und Kategorie, Woche für Woche",
		periodTitle: "Letzte 4 Wochen",
		periodPrev: "4 Wochen davor",
		rivalTitle: "Duell der Woche",
		rivalBehind: "",
		rivalBehindEnd: " Rückstand auf ",
		rivalAhead: "Ihr liegt ",
		rivalAheadEnd: " vor ",
		rivalNone: "Noch kein Team aus deiner Stadt und Kategorie zum Antreten.",
		membersTitle: "Mitglieder",
		membersSub: "Km der Woche · Tage mit Lauf",
		consistent: "Am konstantesten",
		needsHelp: "Braucht Unterstützung",
		you: " (du)",
		daysWeek: " Tage",
		insightsTitle: "Highlights",
		fair: "Nur zum Ansehen: Analytics zeigt die Zahlen, ändert aber keine Punkte oder Rangliste.",
		errorTitle: "Konnte gerade nicht laden",
		errorBody: "Prüfe dein Internet und versuch es noch mal.",
		retry: "Erneut versuchen",
		previewTitle: "Die Berichte deines Teams",
		previewBody:
			"Mit Team Pro zeigen diese Berichte die echten Zahlen deines Teams, aktualisiert nach jedem Lauf.",
		previewCta: "Berichte meines Teams ansehen",
	},
	"it-IT": {
		weekLabel: "QUESTA SETTIMANA",
		vsLast: " vs settimana scorsa",
		ran: " hanno corso",
		of: " su ",
		position: (n) => `${String(n)}º in città`,
		rankPos: (n) => `${String(n)}º`,
		weeksTitle: "Ultime 8 settimane",
		weeksSub: "Chilometri della squadra per settimana",
		rankTitle: "Posizione in classifica",
		rankSub: "Nella tua città e categoria, settimana dopo settimana",
		periodTitle: "Ultime 4 settimane",
		periodPrev: "4 settimane prima",
		rivalTitle: "Sfida della settimana",
		rivalBehind: "Mancano ",
		rivalBehindEnd: " per raggiungere ",
		rivalAhead: "Siete ",
		rivalAheadEnd: " avanti rispetto a ",
		rivalNone: "Ancora nessuna squadra della tua città e categoria da sfidare.",
		membersTitle: "Membri",
		membersSub: "Km della settimana · giorni con corsa",
		consistent: "Più costante",
		needsHelp: "Ha bisogno di una spinta",
		you: " (tu)",
		daysWeek: " giorni",
		insightsTitle: "In evidenza",
		fair: "Solo lettura: Analytics mostra i numeri, non cambia punti né classifica.",
		errorTitle: "Impossibile caricare ora",
		errorBody: "Controlla la connessione e riprova.",
		retry: "Riprova",
		previewTitle: "I report della tua squadra",
		previewBody:
			"Con Team Pro, questi report mostrano i numeri reali della tua squadra, aggiornati a ogni corsa.",
		previewCta: "Vedi i report della mia squadra",
	},
};

export const ANALYTICS_INSIGHTS_TRANSLATIONS: ICopyTranslations<typeof ANALYTICS_INSIGHTS_PT> = {
	"en-US": {
		weekKm: (km) => `The team ran ${km} km this week.`,
		delta: (delta) => `${delta}% compared with last week.`,
		runners: (runners, members) => `${String(runners)} of ${String(members)} members ran.`,
		rival: (km, name) => `${km} km to go to catch ${name}.`,
		consistent: (name, days) => `Most consistent: ${name}, ${String(days)} running days this week.`,
		climbedUp: (n) => `The team climbed ${String(n)} ${n === 1 ? "spot" : "spots"} in the ranking.`,
		climbedDown: (n) =>
			`The team dropped ${String(n)} ${n === 1 ? "spot" : "spots"} in the ranking.`,
		notRan: (names) => `Haven't run yet: ${names}. Give them a shout?`,
	},
	"es-ES": {
		weekKm: (km) => `El equipo corrió ${km} km esta semana.`,
		delta: (delta) => `${delta}% respecto a la semana pasada.`,
		runners: (runners, members) => `${String(runners)} de ${String(members)} miembros corrieron.`,
		rival: (km, name) => `Faltan ${km} km para alcanzar a ${name}.`,
		consistent: (name, days) =>
			`Más constante: ${name}, ${String(days)} días de carrera en la semana.`,
		climbedUp: (n) =>
			`El equipo subió ${String(n)} ${n === 1 ? "puesto" : "puestos"} en la clasificación.`,
		climbedDown: (n) =>
			`El equipo bajó ${String(n)} ${n === 1 ? "puesto" : "puestos"} en la clasificación.`,
		notRan: (names) => `Aún no han corrido: ${names}. ¿Los llamamos?`,
	},
	"fr-FR": {
		weekKm: (km) => `L'équipe a couru ${km} km cette semaine.`,
		delta: (delta) => `${delta} % par rapport à la semaine dernière.`,
		runners: (runners, members) => `${String(runners)} membres sur ${String(members)} ont couru.`,
		rival: (km, name) => `Encore ${km} km pour rattraper ${name}.`,
		consistent: (name, days) =>
			`Le plus régulier : ${name}, ${String(days)} jours de course cette semaine.`,
		climbedUp: (n) =>
			`L'équipe a gagné ${String(n)} ${n === 1 ? "place" : "places"} au classement.`,
		climbedDown: (n) =>
			`L'équipe a perdu ${String(n)} ${n === 1 ? "place" : "places"} au classement.`,
		notRan: (names) => `N'ont pas encore couru : ${names}. On les motive ?`,
	},
	"de-DE": {
		weekKm: (km) => `Das Team ist diese Woche ${km} km gelaufen.`,
		delta: (delta) => `${delta} % im Vergleich zur letzten Woche.`,
		runners: (runners, members) =>
			`${String(runners)} von ${String(members)} Mitgliedern sind gelaufen.`,
		rival: (km, name) => `Noch ${km} km, um ${name} einzuholen.`,
		consistent: (name, days) => `Am konstantesten: ${name}, ${String(days)} Lauftage diese Woche.`,
		climbedUp: (n) =>
			`Das Team ist ${String(n)} ${n === 1 ? "Platz" : "Plätze"} in der Rangliste gestiegen.`,
		climbedDown: (n) =>
			`Das Team ist ${String(n)} ${n === 1 ? "Platz" : "Plätze"} in der Rangliste gefallen.`,
		notRan: (names) => `Noch nicht gelaufen: ${names}. Wollen wir sie motivieren?`,
	},
	"it-IT": {
		weekKm: (km) => `La squadra ha corso ${km} km questa settimana.`,
		delta: (delta) => `${delta}% rispetto alla settimana scorsa.`,
		runners: (runners, members) => `${String(runners)} membri su ${String(members)} hanno corso.`,
		rival: (km, name) => `Mancano ${km} km per raggiungere ${name}.`,
		consistent: (name, days) =>
			`Più costante: ${name}, ${String(days)} giorni di corsa nella settimana.`,
		climbedUp: (n) =>
			`La squadra è salita di ${String(n)} ${n === 1 ? "posizione" : "posizioni"} in classifica.`,
		climbedDown: (n) =>
			`La squadra è scesa di ${String(n)} ${n === 1 ? "posizione" : "posizioni"} in classifica.`,
		notRan: (names) => `Non hanno ancora corso: ${names}. Li chiamiamo?`,
	},
};

// Vitrine: mesmos itens, na mesma ordem (só título e texto mudam)
export const ANALYTICS_PREVIEW_TRANSLATIONS: ICopyTranslations<typeof ANALYTICS_PREVIEW_PT> = {
	"en-US": [
		{ title: "This week", text: "Team km, how many ran and the position in the city." },
		{ title: "Highlights", text: "Simple notes on what improved and what needs a boost." },
		{ title: "Last 8 weeks", text: "The team's km week by week, on a chart." },
		{ title: "This week's battle", text: "How far you are from catching the team ahead." },
		{ title: "Ranking position", text: "How the team rose or fell in the city and category." },
		{
			title: "Members",
			text: "Everyone's km and running days, the most consistent and who needs a boost.",
		},
	],
	"es-ES": [
		{ title: "Esta semana", text: "Km del equipo, cuántos corrieron y el puesto en la ciudad." },
		{
			title: "Destacados",
			text: "Frases simples sobre lo que mejoró y lo que necesita un empujón.",
		},
		{ title: "Últimas 8 semanas", text: "Los km del equipo semana a semana, en el gráfico." },
		{ title: "Duelo de la semana", text: "Cuánto falta para alcanzar al equipo de delante." },
		{
			title: "Puesto en la clasificación",
			text: "Cómo subió o bajó el equipo en la ciudad y la categoría.",
		},
		{
			title: "Miembros",
			text: "Km y días con carrera de cada uno, el más constante y quién necesita un empujón.",
		},
	],
	"fr-FR": [
		{
			title: "Cette semaine",
			text: "Km de l'équipe, combien ont couru et la place dans la ville.",
		},
		{
			title: "Points forts",
			text: "Des phrases simples sur ce qui a progressé et ce qui a besoin d'un coup de pouce.",
		},
		{
			title: "8 dernières semaines",
			text: "Les km de l'équipe semaine après semaine, en graphique.",
		},
		{ title: "Duel de la semaine", text: "Ce qu'il manque pour rattraper l'équipe de devant." },
		{
			title: "Place au classement",
			text: "Comment l'équipe a monté ou baissé dans la ville et la catégorie.",
		},
		{
			title: "Membres",
			text: "Km et jours de course de chacun, le plus régulier et qui a besoin d'un coup de pouce.",
		},
	],
	"de-DE": [
		{ title: "Diese Woche", text: "Team-Km, wie viele gelaufen sind und der Platz in der Stadt." },
		{ title: "Highlights", text: "Einfache Sätze dazu, was besser wurde und wo es Hilfe braucht." },
		{ title: "Letzte 8 Wochen", text: "Die Team-Km Woche für Woche im Diagramm." },
		{ title: "Duell der Woche", text: "Wie viel fehlt, um das Team vor euch einzuholen." },
		{
			title: "Platz in der Rangliste",
			text: "Wie das Team in Stadt und Kategorie gestiegen oder gefallen ist.",
		},
		{
			title: "Mitglieder",
			text: "Km und Lauftage aller, wer am konstantesten ist und wer Unterstützung braucht.",
		},
	],
	"it-IT": [
		{
			title: "Questa settimana",
			text: "Km della squadra, quanti hanno corso e la posizione in città.",
		},
		{
			title: "In evidenza",
			text: "Frasi semplici su cosa è migliorato e cosa ha bisogno di una spinta.",
		},
		{
			title: "Ultime 8 settimane",
			text: "I km della squadra settimana dopo settimana, nel grafico.",
		},
		{ title: "Sfida della settimana", text: "Quanto manca per raggiungere la squadra davanti." },
		{
			title: "Posizione in classifica",
			text: "Come la squadra è salita o scesa in città e nella categoria.",
		},
		{
			title: "Membri",
			text: "Km e giorni con corsa di ognuno, il più costante e chi ha bisogno di una spinta.",
		},
	],
};
