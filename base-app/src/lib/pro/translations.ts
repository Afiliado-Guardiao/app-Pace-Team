import type { ICopyTranslations } from "@/i18n";

import type { PRO_OFFER_LEADS_PT, PRO_OFFER_PT, PRO_PURCHASE_TOASTS_PT } from "./constants";

export const PRO_PURCHASE_TOASTS_TRANSLATIONS: ICopyTranslations<typeof PRO_PURCHASE_TOASTS_PT> = {
	"en-US": {
		restored: { title: "Purchases restored" },
		nothingToRestore: {
			title: "No subscription found",
			message: "Make sure you're using the same Apple account you bought with.",
		},
		pending: {
			title: "Purchase done!",
			message: "Apple's confirmation may take a few minutes. Pro unlocks on its own.",
		},
		error: { title: "That didn't work. Try again." },
	},
	"es-ES": {
		restored: { title: "Compras restauradas" },
		nothingToRestore: {
			title: "No se encontró ninguna suscripción",
			message: "Comprueba que usas la misma cuenta de Apple de la compra.",
		},
		pending: {
			title: "¡Compra hecha!",
			message: "La confirmación de Apple puede tardar unos minutos. Pro se desbloquea solo.",
		},
		error: { title: "No salió bien. Inténtalo de nuevo." },
	},
	"fr-FR": {
		restored: { title: "Achats restaurés" },
		nothingToRestore: {
			title: "Aucun abonnement trouvé",
			message: "Vérifiez que vous utilisez le même compte Apple que pour l'achat.",
		},
		pending: {
			title: "Achat effectué !",
			message: "La confirmation d'Apple peut prendre quelques minutes. Pro se débloque tout seul.",
		},
		error: { title: "Ça n'a pas marché. Réessayez." },
	},
	"de-DE": {
		restored: { title: "Käufe wiederhergestellt" },
		nothingToRestore: {
			title: "Kein Abo gefunden",
			message: "Prüfe, ob du denselben Apple-Account wie beim Kauf nutzt.",
		},
		pending: {
			title: "Kauf erledigt!",
			message:
				"Die Bestätigung von Apple kann ein paar Minuten dauern. Pro wird von selbst freigeschaltet.",
		},
		error: { title: "Hat gerade nicht geklappt. Versuch es noch mal." },
	},
	"it-IT": {
		restored: { title: "Acquisti ripristinati" },
		nothingToRestore: {
			title: "Nessun abbonamento trovato",
			message: "Controlla di usare lo stesso account Apple dell'acquisto.",
		},
		pending: {
			title: "Acquisto fatto!",
			message: "La conferma di Apple può richiedere qualche minuto. Pro si sblocca da solo.",
		},
		error: { title: "Non è andata. Riprova." },
	},
};

export const PRO_OFFER_LEADS_TRANSLATIONS: ICopyTranslations<typeof PRO_OFFER_LEADS_PT> = {
	"en-US": {
		ai: "To chat with Buddy about your runs, subscribe to Team Pro.",
		studio: "To use this look on your Buddy, subscribe to Team Pro.",
		analytics: "To see your team's reports, subscribe to Team Pro.",
		hydration: "To log water and get your daily goal, subscribe to Team Pro.",
		general: "Unlock Pro features for you and your team.",
	},
	"es-ES": {
		ai: "Para hablar con Buddy sobre tus carreras, suscríbete a Team Pro.",
		studio: "Para usar este estilo en tu Buddy, suscríbete a Team Pro.",
		analytics: "Para ver los informes de tu equipo, suscríbete a Team Pro.",
		hydration: "Para registrar el agua y recibir tu meta del día, suscríbete a Team Pro.",
		general: "Desbloquea las funciones Pro para ti y para tu equipo.",
	},
	"fr-FR": {
		ai: "Pour discuter avec Buddy de vos courses, abonnez-vous à Team Pro.",
		studio: "Pour utiliser ce look sur votre Buddy, abonnez-vous à Team Pro.",
		analytics: "Pour voir les rapports de votre équipe, abonnez-vous à Team Pro.",
		hydration: "Pour noter votre eau et recevoir votre objectif du jour, abonnez-vous à Team Pro.",
		general: "Débloquez les fonctions Pro pour vous et votre équipe.",
	},
	"de-DE": {
		ai: "Um mit Buddy über deine Läufe zu chatten, abonniere Team Pro.",
		studio: "Um diesen Look für deinen Buddy zu nutzen, abonniere Team Pro.",
		analytics: "Um die Berichte deines Teams zu sehen, abonniere Team Pro.",
		hydration: "Um Wasser zu erfassen und dein Tagesziel zu bekommen, abonniere Team Pro.",
		general: "Schalte die Pro-Funktionen für dich und dein Team frei.",
	},
	"it-IT": {
		ai: "Per parlare con Buddy delle tue corse, abbonati a Team Pro.",
		studio: "Per usare questo look sul tuo Buddy, abbonati a Team Pro.",
		analytics: "Per vedere i report della tua squadra, abbonati a Team Pro.",
		hydration:
			"Per registrare l'acqua e ricevere il tuo obiettivo del giorno, abbonati a Team Pro.",
		general: "Sblocca le funzioni Pro per te e per la tua squadra.",
	},
};

export const PRO_OFFER_TRANSLATIONS: ICopyTranslations<typeof PRO_OFFER_PT> = {
	"en-US": {
		title: "You + 9 from your team",
		sub: "A single subscription unlocks Pro features for up to 10 people on the team, you included.",
		benefits: [
			{ text: "PACE AI: Buddy answers questions about your runs" },
			{ text: "Buddy Studio: colors, accessories and effects" },
			{ text: "Team Analytics: team reports" },
			{ text: "PACE HYDRATION: your daily water goal" },
		],
		fair: "Pro doesn't give points, km or a ranking spot.",
		monthly: "Monthly",
		annual: "Yearly",
		perMonth: "/month",
		perYear: "/year",
		annualEquivalent: " per month",
		save: "Save ",
		trialSuffix: " free",
		subscribe: "Subscribe · ",
		startTrial: "Start free trial",
		confirming: "Confirming with Apple…",
		loadError: "Couldn't load the plans. Check your internet connection.",
		retry: "Try again",
		later: "Not now",
		legal:
			"Payment is charged to your Apple account when you confirm the purchase. The subscription renews automatically at the same price unless canceled at least 24 hours before the end of the period. Cancel anytime in Settings › [your name] › Subscriptions.",
		trialLegal:
			" When the free trial ends, the subscription is charged unless canceled before then.",
		restore: "Restore purchases",
		terms: "Terms of Use",
		privacy: "Privacy Policy",
		doneTitle: "You're PRO now!",
		doneTeam: "Apple confirmed it. Up to 10 people on your team can now use Pro features.",
		doneSolo:
			"Apple confirmed it and Pro features are yours. Now build your team and invite up to 9 people: the subscription covers them too.",
		doneCreateTeam: "Build my team",
		doneOk: "Let's go!",
	},
	"es-ES": {
		title: "Tú + 9 de tu equipo",
		sub: "Una sola suscripción desbloquea las funciones Pro para hasta 10 personas del equipo, tú incluido.",
		benefits: [
			{ text: "PACE AI: Buddy responde sobre tus carreras" },
			{ text: "Buddy Studio: colores, accesorios y efectos" },
			{ text: "Team Analytics: informes del equipo" },
			{ text: "PACE HYDRATION: tu meta de agua del día" },
		],
		fair: "Pro no da puntos, km ni puesto en la clasificación.",
		monthly: "Mensual",
		annual: "Anual",
		perMonth: "/mes",
		perYear: "/año",
		annualEquivalent: " al mes",
		save: "Ahorra ",
		trialSuffix: " gratis",
		subscribe: "Suscribirse · ",
		startTrial: "Empezar prueba gratis",
		confirming: "Confirmando con Apple…",
		loadError: "No se pudieron cargar los planes. Revisa tu conexión a internet.",
		retry: "Intentar de nuevo",
		later: "Ahora no",
		legal:
			"El cargo se realiza en tu cuenta de Apple al confirmar la compra. La suscripción se renueva automáticamente por el mismo precio, salvo que se cancele al menos 24 horas antes del final del periodo. Cancela cuando quieras en Ajustes › [tu nombre] › Suscripciones.",
		trialLegal:
			" Al terminar la prueba gratis se cobra la suscripción, salvo que la canceles antes.",
		restore: "Restaurar compras",
		terms: "Términos de uso",
		privacy: "Política de privacidad",
		doneTitle: "¡Ya eres PRO!",
		doneTeam: "Apple lo confirmó. Hasta 10 personas de tu equipo ya pueden usar las funciones Pro.",
		doneSolo:
			"Apple lo confirmó y las funciones Pro ya son tuyas. Ahora arma tu equipo e invita hasta 9 personas: la suscripción también vale para ellas.",
		doneCreateTeam: "Armar mi equipo",
		doneOk: "¡Vamos!",
	},
	"fr-FR": {
		title: "Vous + 9 de votre équipe",
		sub: "Un seul abonnement débloque les fonctions Pro pour jusqu'à 10 personnes de l'équipe, vous compris.",
		benefits: [
			{ text: "PACE AI : Buddy répond sur vos courses" },
			{ text: "Buddy Studio : couleurs, accessoires et effets" },
			{ text: "Team Analytics : rapports de l'équipe" },
			{ text: "PACE HYDRATION : votre objectif d'eau du jour" },
		],
		fair: "Pro ne donne ni points, ni km, ni place au classement.",
		monthly: "Mensuel",
		annual: "Annuel",
		perMonth: "/mois",
		perYear: "/an",
		annualEquivalent: " par mois",
		save: "Économisez ",
		trialSuffix: " gratuits",
		subscribe: "S'abonner · ",
		startTrial: "Commencer l'essai gratuit",
		confirming: "Confirmation avec Apple…",
		loadError: "Impossible de charger les offres. Vérifiez votre connexion internet.",
		retry: "Réessayer",
		later: "Pas maintenant",
		legal:
			"Le paiement est débité sur votre compte Apple à la confirmation de l'achat. L'abonnement se renouvelle automatiquement au même prix, sauf s'il est annulé au moins 24 heures avant la fin de la période. Annulez quand vous voulez dans Réglages › [votre nom] › Abonnements.",
		trialLegal: " À la fin de l'essai gratuit, l'abonnement est facturé, sauf annulation avant.",
		restore: "Restaurer les achats",
		terms: "Conditions d'utilisation",
		privacy: "Politique de confidentialité",
		doneTitle: "Vous êtes PRO !",
		doneTeam:
			"Apple a confirmé. Jusqu'à 10 personnes de votre équipe peuvent déjà utiliser les fonctions Pro.",
		doneSolo:
			"Apple a confirmé et les fonctions Pro sont à vous. Créez maintenant votre équipe et invitez jusqu'à 9 personnes : l'abonnement vaut aussi pour elles.",
		doneCreateTeam: "Créer mon équipe",
		doneOk: "C'est parti !",
	},
	"de-DE": {
		title: "Du + 9 aus deinem Team",
		sub: "Ein einziges Abo schaltet die Pro-Funktionen für bis zu 10 Personen im Team frei, du eingeschlossen.",
		benefits: [
			{ text: "PACE AI: Buddy beantwortet Fragen zu deinen Läufen" },
			{ text: "Buddy Studio: Farben, Accessoires und Effekte" },
			{ text: "Team Analytics: Berichte zum Team" },
			{ text: "PACE HYDRATION: dein tägliches Wasserziel" },
		],
		fair: "Pro gibt keine Punkte, keine km und keinen Platz in der Rangliste.",
		monthly: "Monatlich",
		annual: "Jährlich",
		perMonth: "/Monat",
		perYear: "/Jahr",
		annualEquivalent: " pro Monat",
		save: "Spare ",
		trialSuffix: " gratis",
		subscribe: "Abonnieren · ",
		startTrial: "Gratis testen",
		confirming: "Bestätigung bei Apple…",
		loadError: "Die Pläne konnten nicht geladen werden. Prüfe deine Internetverbindung.",
		retry: "Erneut versuchen",
		later: "Jetzt nicht",
		legal:
			"Die Zahlung wird bei Bestätigung des Kaufs deinem Apple-Account belastet. Das Abo verlängert sich automatisch zum gleichen Preis, sofern es nicht mindestens 24 Stunden vor Ende des Zeitraums gekündigt wird. Kündige jederzeit unter Einstellungen › [dein Name] › Abonnements.",
		trialLegal:
			" Nach Ende des Gratis-Tests wird das Abo berechnet, sofern du es nicht vorher kündigst.",
		restore: "Käufe wiederherstellen",
		terms: "Nutzungsbedingungen",
		privacy: "Datenschutzerklärung",
		doneTitle: "Du bist jetzt PRO!",
		doneTeam:
			"Apple hat bestätigt. Bis zu 10 Personen aus deinem Team können die Pro-Funktionen jetzt nutzen.",
		doneSolo:
			"Apple hat bestätigt und die Pro-Funktionen gehören dir. Stell jetzt dein Team zusammen und lade bis zu 9 Personen ein: Das Abo gilt auch für sie.",
		doneCreateTeam: "Mein Team zusammenstellen",
		doneOk: "Los geht's!",
	},
	"it-IT": {
		title: "Tu + 9 della tua squadra",
		sub: "Un solo abbonamento sblocca le funzioni Pro per un massimo di 10 persone della squadra, te compreso.",
		benefits: [
			{ text: "PACE AI: Buddy risponde sulle tue corse" },
			{ text: "Buddy Studio: colori, accessori ed effetti" },
			{ text: "Team Analytics: report della squadra" },
			{ text: "PACE HYDRATION: il tuo obiettivo d'acqua del giorno" },
		],
		fair: "Pro non dà punti, km né posizioni in classifica.",
		monthly: "Mensile",
		annual: "Annuale",
		perMonth: "/mese",
		perYear: "/anno",
		annualEquivalent: " al mese",
		save: "Risparmi ",
		trialSuffix: " gratis",
		subscribe: "Abbonati · ",
		startTrial: "Inizia la prova gratuita",
		confirming: "Conferma con Apple…",
		loadError: "Impossibile caricare i piani. Controlla la connessione a internet.",
		retry: "Riprova",
		later: "Non ora",
		legal:
			"L'addebito avviene sul tuo account Apple alla conferma dell'acquisto. L'abbonamento si rinnova automaticamente allo stesso prezzo, a meno che non venga disdetto almeno 24 ore prima della fine del periodo. Disdici quando vuoi in Impostazioni › [il tuo nome] › Abbonamenti.",
		trialLegal:
			" Al termine della prova gratuita l'abbonamento viene addebitato, salvo disdetta prima.",
		restore: "Ripristina acquisti",
		terms: "Termini di utilizzo",
		privacy: "Informativa sulla privacy",
		doneTitle: "Ora sei PRO!",
		doneTeam:
			"Apple ha confermato. Fino a 10 persone della tua squadra possono già usare le funzioni Pro.",
		doneSolo:
			"Apple ha confermato e le funzioni Pro sono tue. Ora crea la tua squadra e invita fino a 9 persone: l'abbonamento vale anche per loro.",
		doneCreateTeam: "Crea la mia squadra",
		doneOk: "Andiamo!",
	},
};
