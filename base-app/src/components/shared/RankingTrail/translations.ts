import type { ICopyTranslations } from "@/i18n";

import type { TRAIL_PT } from "./copy";
import type { REGIONS_PT } from "./geometry";

export const TRAIL_TRANSLATIONS: ICopyTranslations<typeof TRAIL_PT> = {
	"en-US": {
		you: "YOU",
		a11y: (rank, name, points) => `Place ${String(rank)}, ${name}, ${String(points)} points`,
		mine: ", your team",
	},
	"es-ES": {
		you: "TÚ",
		a11y: (rank, name, points) => `${String(rank)}.º puesto, ${name}, ${String(points)} puntos`,
		mine: ", tu equipo",
	},
	"fr-FR": {
		you: "VOUS",
		a11y: (rank, name, points) => `${String(rank)}e place, ${name}, ${String(points)} points`,
		mine: ", votre équipe",
	},
	"de-DE": {
		you: "DU",
		a11y: (rank, name, points) => `Platz ${String(rank)}, ${name}, ${String(points)} Punkte`,
		mine: ", dein Team",
	},
	"it-IT": {
		you: "TU",
		a11y: (rank, name, points) => `${String(rank)}º posto, ${name}, ${String(points)} punti`,
		mine: ", la tua squadra",
	},
};

// Regiões da trilha (mesma ordem; a altura não muda)
export const REGIONS_TRANSLATIONS: ICopyTranslations<typeof REGIONS_PT> = {
	"en-US": [
		["Summit", 360],
		["Slope", 760],
		["River bridge", 1240],
		["Forest", 1650],
	],
	"es-ES": [
		["Cima", 360],
		["Ladera", 760],
		["Puente del río", 1240],
		["Bosque", 1650],
	],
	"fr-FR": [
		["Sommet", 360],
		["Versant", 760],
		["Pont de la rivière", 1240],
		["Forêt", 1650],
	],
	"de-DE": [
		["Gipfel", 360],
		["Hang", 760],
		["Flussbrücke", 1240],
		["Wald", 1650],
	],
	"it-IT": [
		["Vetta", 360],
		["Pendio", 760],
		["Ponte sul fiume", 1240],
		["Foresta", 1650],
	],
};
