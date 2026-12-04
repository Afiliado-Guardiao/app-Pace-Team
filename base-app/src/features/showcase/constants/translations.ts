import type { ICopyTranslations } from "@/i18n";

import type { HAND_NOTES_PT, SHOWCASE_PT } from "./index";

// Mesmas frases à mão, na mesma ordem (só o texto muda)
export const HAND_NOTES_TRANSLATIONS: ICopyTranslations<typeof HAND_NOTES_PT> = {
	"en-US": [
		{ text: "connect your\nwatch" },
		{ text: "to push the\nteam to earn\nmore points" },
		{ text: "tells you how much water to drink after a run and other\nfeatures" },
		{ text: "but be careful not to let him get sick from lack of running" },
	],
	"es-ES": [
		{ text: "conecta tu\nreloj" },
		{ text: "para animar al\nequipo a ganar\nmás puntos" },
		{ text: "te dice cuánta agua beber después de correr y otras\nfunciones" },
		{ text: "pero cuidado de no dejarlo enfermo por falta de carreras" },
	],
	"fr-FR": [
		{ text: "connectez votre\nmontre" },
		{ text: "pour motiver\nl'équipe à gagner\nplus de points" },
		{ text: "dit combien d'eau boire après la course et d'autres\nfonctions" },
		{ text: "mais attention à ne pas le rendre malade faute de courses" },
	],
	"de-DE": [
		{ text: "verbinde deine\nUhr" },
		{ text: "um das Team\nanzuspornen, mehr\nPunkte zu holen" },
		{ text: "sagt dir, wie viel Wasser du nach dem Lauf trinken sollst, und mehr\nFunktionen" },
		{ text: "aber pass auf, dass er nicht krank wird, weil ihr nicht lauft" },
	],
	"it-IT": [
		{ text: "collega il tuo\norologio" },
		{ text: "per spingere la\nsquadra a guadagnare\npiù punti" },
		{ text: "ti dice quanta acqua bere dopo la corsa e altre\nfunzioni" },
		{ text: "ma attenzione a non farlo ammalare per mancanza di corse" },
	],
};

export const SHOWCASE_TRANSLATIONS: ICopyTranslations<typeof SHOWCASE_PT> = {
	"en-US": {
		lineA: "Every run.",
		lineB: "Every km.",
		lineC: "Together.",
		cta: "Get started",
		login: "I already have an account",
	},
	"es-ES": {
		lineA: "Cada carrera.",
		lineB: "Cada km.",
		lineC: "Juntos.",
		cta: "Empezar",
		login: "Ya tengo cuenta",
	},
	"fr-FR": {
		lineA: "Chaque course.",
		lineB: "Chaque km.",
		lineC: "Ensemble.",
		cta: "Commencer",
		login: "J'ai déjà un compte",
	},
	"de-DE": {
		lineA: "Jeder Lauf.",
		lineB: "Jeder km.",
		lineC: "Zusammen.",
		cta: "Los geht's",
		login: "Ich habe schon ein Konto",
	},
	"it-IT": {
		lineA: "Ogni corsa.",
		lineB: "Ogni km.",
		lineC: "Insieme.",
		cta: "Inizia",
		login: "Ho già un account",
	},
};
