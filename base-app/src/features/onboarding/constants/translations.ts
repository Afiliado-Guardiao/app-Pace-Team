import type { ICopyTranslations } from "@/i18n";

import type { ONBOARDING_PT, SLIDES_PT } from "./index";

export const SLIDES_TRANSLATIONS: ICopyTranslations<typeof SLIDES_PT> = {
	"en-US": [
		{
			lineA: "Build your",
			lineB: "team",
			text: "Create a team, invite your friends and run together toward a shared goal.",
		},
		{
			lineA: "Every km",
			lineB: "counts",
			text: "Log your runs with GPS, earn points and help your team climb.",
		},
	],
	"es-ES": [
		{
			lineA: "Arma tu",
			lineB: "equipo",
			text: "Crea un equipo, invita a tus amigos y corran juntos por un objetivo común.",
		},
		{
			lineA: "Cada km",
			lineB: "cuenta",
			text: "Registra tus carreras con GPS, suma puntos y ayuda a tu equipo a subir.",
		},
	],
	"fr-FR": [
		{
			lineA: "Montez votre",
			lineB: "équipe",
			text: "Créez une équipe, invitez vos amis et courez ensemble vers un objectif commun.",
		},
		{
			lineA: "Chaque km",
			lineB: "compte",
			text: "Enregistrez vos courses par GPS, gagnez des points et aidez votre équipe à monter.",
		},
	],
	"de-DE": [
		{
			lineA: "Stell dein",
			lineB: "Team auf",
			text: "Gründe ein Team, lade deine Freunde ein und lauft gemeinsam auf ein Ziel hin.",
		},
		{
			lineA: "Jeder km",
			lineB: "zählt",
			text: "Zeichne deine Läufe per GPS auf, sammle Punkte und hilf deinem Team nach oben.",
		},
	],
	"it-IT": [
		{
			lineA: "Crea la tua",
			lineB: "squadra",
			text: "Crea una squadra, invita i tuoi amici e correte insieme verso un obiettivo comune.",
		},
		{
			lineA: "Ogni km",
			lineB: "conta",
			text: "Registra le tue corse con il GPS, accumula punti e aiuta la tua squadra a salire.",
		},
	],
};

export const ONBOARDING_TRANSLATIONS: ICopyTranslations<typeof ONBOARDING_PT> = {
	"en-US": {
		skip: "Skip",
		next: "Next",
		step: (n) => `Step ${n}`,
		orbitText: "Connect with your friends, run together and",
		orbitHighlight: "climb the ranking",
	},
	"es-ES": {
		skip: "Saltar",
		next: "Siguiente",
		step: (n) => `Paso ${n}`,
		orbitText: "Conéctate con tus amigos, corran juntos y",
		orbitHighlight: "sube en la clasificación",
	},
	"fr-FR": {
		skip: "Passer",
		next: "Suivant",
		step: (n) => `Étape ${n}`,
		orbitText: "Connectez-vous avec vos amis, courez ensemble et",
		orbitHighlight: "grimpez au classement",
	},
	"de-DE": {
		skip: "Überspringen",
		next: "Weiter",
		step: (n) => `Schritt ${n}`,
		orbitText: "Verbinde dich mit deinen Freunden, lauft zusammen und",
		orbitHighlight: "steigt in der Rangliste auf",
	},
	"it-IT": {
		skip: "Salta",
		next: "Avanti",
		step: (n) => `Passo ${n}`,
		orbitText: "Connettiti con i tuoi amici, correte insieme e",
		orbitHighlight: "scalate la classifica",
	},
};
