import type { ICopyTranslations } from "@/i18n";

import type { WATCH_BRANDS_PT, WATCH_PT, WATCH_TOASTS_PT } from "./index";

export const WATCH_TRANSLATIONS: ICopyTranslations<typeof WATCH_PT> = {
	"en-US": {
		title: "Watch & Apple Health",
		heroTitle: "Ran with your watch? It counts.",
		heroBody:
			"Connect PACE TEAM to the iPhone Health app. Runs your watch saves there come into your history automatically and add points for you and your team.",
		connect: "Connect to Apple Health",
		connecting: "Opening…",
		syncNow: "Fetch runs now",
		syncing: "Fetching…",
		disconnect: "Disconnect",
		connectedTitle: "Connected",
		since: "Runs from",
		lastSync: "Last fetch",
		never: "not fetched yet",
		imported: "Watch runs",
		brandsTitle: "How to turn it on for your watch",
		rules:
			"Counts with the same rules as app runs (at least 1 minute and 100 m). Only runs from the day you connected come in. Ran with the app and the watch at the same time? It only counts once.",
		privacy:
			"PACE TEAM only reads your runs (distance, time, heart rate and route). It doesn't write anything to the Health app and doesn't use this data for ads.",
		checkAccess:
			"No runs came in? Check Settings › Health › Data Access & Devices › PACE TEAM to see if runs are allowed.",
		unavailable: "The Health app is only on iPhone.",
		importedTitle: (count) =>
			count === 1
				? "1 run from your watch came in"
				: `${String(count)} runs from your watch came in`,
		months: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
		dayLabel: (day, month) => `${month} ${day}`,
		justNow: "just now",
		minutesAgo: (minutes) => `${minutes} min ago`,
	},
	"es-ES": {
		title: "Reloj y Salud de Apple",
		heroTitle: "¿Corriste con el reloj? Suma puntos.",
		heroBody:
			"Conecta PACE TEAM a la app Salud del iPhone. Las carreras que tu reloj guarde allí entran solas en tu historial y suman puntos para ti y para tu equipo.",
		connect: "Conectar con Salud de Apple",
		connecting: "Abriendo…",
		syncNow: "Buscar carreras ahora",
		syncing: "Buscando…",
		disconnect: "Desconectar",
		connectedTitle: "Conectado",
		since: "Carreras desde",
		lastSync: "Última búsqueda",
		never: "aún no se buscó",
		imported: "Carreras del reloj",
		brandsTitle: "Cómo activarlo en tu reloj",
		rules:
			"Suma con las mismas reglas que las carreras de la app (mínimo 1 minuto y 100 m). Solo entran carreras desde el día en que conectaste. ¿Corriste con la app y el reloj a la vez? Cuenta una sola vez.",
		privacy:
			"PACE TEAM solo lee tus carreras (distancia, tiempo, frecuencia cardiaca y recorrido). No escribe nada en la app Salud ni usa estos datos para anuncios.",
		checkAccess:
			"¿No llegó ninguna carrera? Revisa en Ajustes › Salud › Acceso a datos y dispositivos › PACE TEAM si las carreras están permitidas.",
		unavailable: "La app Salud solo existe en el iPhone.",
		importedTitle: (count) =>
			count === 1 ? "Llegó 1 carrera del reloj" : `Llegaron ${String(count)} carreras del reloj`,
		months: ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sept", "oct", "nov", "dic"],
		dayLabel: (day, month) => `${day} ${month}`,
		justNow: "hace un momento",
		minutesAgo: (minutes) => `hace ${minutes} min`,
	},
	"fr-FR": {
		title: "Montre et Santé d'Apple",
		heroTitle: "Couru avec votre montre ? Ça compte.",
		heroBody:
			"Connectez PACE TEAM à l'app Santé de l'iPhone. Les courses que votre montre y enregistre arrivent toutes seules dans votre historique et rapportent des points à vous et à votre équipe.",
		connect: "Se connecter à Santé d'Apple",
		connecting: "Ouverture…",
		syncNow: "Récupérer les courses",
		syncing: "Récupération…",
		disconnect: "Déconnecter",
		connectedTitle: "Connecté",
		since: "Courses depuis le",
		lastSync: "Dernière récupération",
		never: "pas encore récupéré",
		imported: "Courses de la montre",
		brandsTitle: "Comment l'activer sur votre montre",
		rules:
			"Ça compte avec les mêmes règles que les courses de l'app (minimum 1 minute et 100 m). Seules les courses à partir du jour de la connexion sont prises en compte. Couru avec l'app et la montre en même temps ? Ça ne compte qu'une fois.",
		privacy:
			"PACE TEAM lit uniquement vos courses (distance, temps, fréquence cardiaque et parcours). Il n'écrit rien dans l'app Santé et n'utilise pas ces données pour la publicité.",
		checkAccess:
			"Aucune course reçue ? Vérifiez dans Réglages › Santé › Accès aux données et appareils › PACE TEAM que les courses sont autorisées.",
		unavailable: "L'app Santé n'existe que sur iPhone.",
		importedTitle: (count) =>
			count === 1
				? "1 course de la montre est arrivée"
				: `${String(count)} courses de la montre sont arrivées`,
		months: [
			"janv.",
			"févr.",
			"mars",
			"avr.",
			"mai",
			"juin",
			"juil.",
			"août",
			"sept.",
			"oct.",
			"nov.",
			"déc.",
		],
		dayLabel: (day, month) => `${day} ${month}`,
		justNow: "à l'instant",
		minutesAgo: (minutes) => `il y a ${minutes} min`,
	},
	"de-DE": {
		title: "Uhr & Apple Health",
		heroTitle: "Mit der Uhr gelaufen? Zählt auch.",
		heroBody:
			"Verbinde PACE TEAM mit der Health-App auf dem iPhone. Läufe, die deine Uhr dort speichert, landen automatisch in deinem Verlauf und bringen dir und deinem Team Punkte.",
		connect: "Mit Apple Health verbinden",
		connecting: "Wird geöffnet…",
		syncNow: "Läufe jetzt abrufen",
		syncing: "Wird abgerufen…",
		disconnect: "Trennen",
		connectedTitle: "Verbunden",
		since: "Läufe ab",
		lastSync: "Letzter Abruf",
		never: "noch nicht abgerufen",
		imported: "Läufe von der Uhr",
		brandsTitle: "So aktivierst du es auf deiner Uhr",
		rules:
			"Zählt nach denselben Regeln wie Läufe in der App (mindestens 1 Minute und 100 m). Nur Läufe ab dem Tag, an dem du verbunden hast, kommen rein. Mit App und Uhr gleichzeitig gelaufen? Zählt nur einmal.",
		privacy:
			"PACE TEAM liest nur deine Läufe (Distanz, Zeit, Herzfrequenz und Strecke). Es schreibt nichts in die Health-App und nutzt diese Daten nicht für Werbung.",
		checkAccess:
			"Kein Lauf angekommen? Prüfe unter Einstellungen › Health › Datenzugriff & Geräte › PACE TEAM, ob Läufe erlaubt sind.",
		unavailable: "Die Health-App gibt es nur auf dem iPhone.",
		importedTitle: (count) =>
			count === 1 ? "1 Lauf von der Uhr ist da" : `${String(count)} Läufe von der Uhr sind da`,
		months: [
			"Jan.",
			"Feb.",
			"März",
			"Apr.",
			"Mai",
			"Juni",
			"Juli",
			"Aug.",
			"Sept.",
			"Okt.",
			"Nov.",
			"Dez.",
		],
		dayLabel: (day, month) => `${day}. ${month}`,
		justNow: "gerade eben",
		minutesAgo: (minutes) => `vor ${minutes} Min.`,
	},
	"it-IT": {
		title: "Orologio e Salute di Apple",
		heroTitle: "Hai corso con l'orologio? Vale punti.",
		heroBody:
			"Collega PACE TEAM all'app Salute dell'iPhone. Le corse che il tuo orologio salva lì entrano da sole nel tuo storico e fanno punti per te e per la squadra.",
		connect: "Collega a Salute di Apple",
		connecting: "Apertura…",
		syncNow: "Cerca corse ora",
		syncing: "Ricerca…",
		disconnect: "Disconnetti",
		connectedTitle: "Collegato",
		since: "Corse dal",
		lastSync: "Ultima ricerca",
		never: "non ancora cercato",
		imported: "Corse dall'orologio",
		brandsTitle: "Come attivarlo sul tuo orologio",
		rules:
			"Vale con le stesse regole delle corse dell'app (minimo 1 minuto e 100 m). Entrano solo le corse dal giorno in cui ti sei collegato. Hai corso con l'app e l'orologio insieme? Conta una volta sola.",
		privacy:
			"PACE TEAM legge solo le tue corse (distanza, tempo, battito e percorso). Non scrive nulla nell'app Salute e non usa questi dati per la pubblicità.",
		checkAccess:
			"Non è arrivata nessuna corsa? Controlla in Impostazioni › Salute › Accesso ai dati e dispositivi › PACE TEAM che le corse siano consentite.",
		unavailable: "L'app Salute esiste solo su iPhone.",
		importedTitle: (count) =>
			count === 1
				? "È arrivata 1 corsa dall'orologio"
				: `Sono arrivate ${String(count)} corse dall'orologio`,
		months: ["gen", "feb", "mar", "apr", "mag", "giu", "lug", "ago", "set", "ott", "nov", "dic"],
		dayLabel: (day, month) => `${day} ${month}`,
		justNow: "poco fa",
		minutesAgo: (minutes) => `${minutes} min fa`,
	},
};

export const WATCH_TOASTS_TRANSLATIONS: ICopyTranslations<typeof WATCH_TOASTS_PT> = {
	"en-US": {
		connected: {
			title: "Watch connected",
			message: "Your next watch runs will come in automatically.",
		},
		unavailable: {
			title: "Apple Health unavailable",
			message: "The Health app is only on iPhone.",
		},
		none: { title: "No new runs from your watch" },
		error: { title: "Couldn't fetch right now", message: "Check your internet and try again." },
	},
	"es-ES": {
		connected: {
			title: "Reloj conectado",
			message: "Tus próximas carreras del reloj entrarán solas.",
		},
		unavailable: {
			title: "Salud de Apple no disponible",
			message: "La app Salud solo existe en el iPhone.",
		},
		none: { title: "Ninguna carrera nueva del reloj" },
		error: {
			title: "No se pudo buscar ahora",
			message: "Revisa tu internet e inténtalo de nuevo.",
		},
	},
	"fr-FR": {
		connected: {
			title: "Montre connectée",
			message: "Vos prochaines courses de la montre arriveront toutes seules.",
		},
		unavailable: {
			title: "Santé d'Apple indisponible",
			message: "L'app Santé n'existe que sur iPhone.",
		},
		none: { title: "Aucune nouvelle course de la montre" },
		error: {
			title: "Récupération impossible pour le moment",
			message: "Vérifiez votre connexion et réessayez.",
		},
	},
	"de-DE": {
		connected: {
			title: "Uhr verbunden",
			message: "Deine nächsten Läufe von der Uhr kommen automatisch.",
		},
		unavailable: {
			title: "Apple Health nicht verfügbar",
			message: "Die Health-App gibt es nur auf dem iPhone.",
		},
		none: { title: "Keine neuen Läufe von der Uhr" },
		error: {
			title: "Abruf gerade nicht möglich",
			message: "Prüf dein Internet und versuch es nochmal.",
		},
	},
	"it-IT": {
		connected: {
			title: "Orologio collegato",
			message: "Le tue prossime corse dall'orologio entreranno da sole.",
		},
		unavailable: {
			title: "Salute di Apple non disponibile",
			message: "L'app Salute esiste solo su iPhone.",
		},
		none: { title: "Nessuna nuova corsa dall'orologio" },
		error: {
			title: "Non è stato possibile cercare ora",
			message: "Controlla la connessione e riprova.",
		},
	},
};

// Mesma ordem das marcas (o nome da marca não se traduz)
export const WATCH_BRANDS_TRANSLATIONS: ICopyTranslations<typeof WATCH_BRANDS_PT> = {
	"en-US": [
		{ how: "Works on its own: run with the Workout app (Outdoor Run)." },
		{ how: "In the Garmin Connect app, turn on Apple Health under connected apps." },
		{ how: "In your watch's app, look for Apple Health (or Health) and turn it on." },
		{ how: "In Strava, turn on Apple Health under Settings › Applications." },
	],
	"es-ES": [
		{ how: "Funciona solo: corre con la app Entreno (Carrera al aire libre)." },
		{ how: "En la app Garmin Connect, activa Salud de Apple en las apps conectadas." },
		{ how: "En la app del reloj, busca Salud de Apple (o Salud) y actívala." },
		{ how: "En Strava, activa Salud de Apple en Ajustes › Aplicaciones." },
	],
	"fr-FR": [
		{ how: "Ça marche tout seul : courez avec l'app Exercice (Course en extérieur)." },
		{ how: "Dans l'app Garmin Connect, activez Santé d'Apple dans les apps connectées." },
		{ how: "Dans l'app de la montre, cherchez Santé d'Apple (ou Santé) et activez-la." },
		{ how: "Dans Strava, activez Santé d'Apple dans Paramètres › Applications." },
	],
	"de-DE": [
		{ how: "Läuft automatisch: lauf mit der Training-App (Outdoor Laufen)." },
		{ how: "Aktiviere in der Garmin Connect App Apple Health unter verbundene Apps." },
		{ how: "Suche in der App deiner Uhr nach Apple Health (oder Health) und aktiviere es." },
		{ how: "Aktiviere in Strava Apple Health unter Einstellungen › Anwendungen." },
	],
	"it-IT": [
		{ how: "Funziona da solo: corri con l'app Allenamento (Corsa all'aperto)." },
		{ how: "Nell'app Garmin Connect, attiva Salute di Apple nelle app collegate." },
		{ how: "Nell'app dell'orologio, cerca Salute di Apple (o Salute) e attivala." },
		{ how: "In Strava, attiva Salute di Apple in Impostazioni › Applicazioni." },
	],
};
