import type { ICopyTranslations } from "@/i18n";

import type { MAP_PT, MAP_REGIONS_PT, MAP_SCOPES_PT } from "./index";

export const MAP_TRANSLATIONS: ICopyTranslations<typeof MAP_PT> = {
	"en-US": {
		title: "Map",
		locate: "Center",
		mine: "My routes",
		teams: "Teams by region",
		empty: "Your routes show up here after your first run.",
		privacy: "Data aggregated by region. We never show other athletes' locations.",
	},
	"es-ES": {
		title: "Mapa",
		locate: "Centrar",
		mine: "Mis rutas",
		teams: "Equipos por región",
		empty: "Tus rutas aparecen aquí después de tu primera carrera.",
		privacy: "Datos agregados por región. Nunca mostramos la ubicación de otros atletas.",
	},
	"fr-FR": {
		title: "Carte",
		locate: "Centrer",
		mine: "Mes parcours",
		teams: "Équipes par région",
		empty: "Vos parcours apparaissent ici après votre première course.",
		privacy:
			"Données agrégées par région. Nous ne montrons jamais la position des autres athlètes.",
	},
	"de-DE": {
		title: "Karte",
		locate: "Zentrieren",
		mine: "Meine Strecken",
		teams: "Teams nach Region",
		empty: "Deine Strecken erscheinen hier nach deinem ersten Lauf.",
		privacy: "Nach Region zusammengefasste Daten. Wir zeigen nie den Standort anderer Athleten.",
	},
	"it-IT": {
		title: "Mappa",
		locate: "Centra",
		mine: "I miei percorsi",
		teams: "Squadre per regione",
		empty: "I tuoi percorsi appaiono qui dopo la prima corsa.",
		privacy: "Dati aggregati per regione. Non mostriamo mai la posizione degli altri atleti.",
	},
};

export const MAP_SCOPES_TRANSLATIONS: ICopyTranslations<typeof MAP_SCOPES_PT> = {
	"en-US": ["City", "State", "Country"],
	"es-ES": ["Ciudad", "Estado", "País"],
	"fr-FR": ["Ville", "Région", "Pays"],
	"de-DE": ["Stadt", "Bundesland", "Land"],
	"it-IT": ["Città", "Regione", "Paese"],
};

export const MAP_REGIONS_TRANSLATIONS: ICopyTranslations<typeof MAP_REGIONS_PT> = {
	"en-US": [{ label: "teams" }, { label: "teams" }, { label: "teams" }],
	"es-ES": [{ label: "equipos" }, { label: "equipos" }, { label: "equipos" }],
	"fr-FR": [{ label: "équipes" }, { label: "équipes" }, { label: "équipes" }],
	"de-DE": [{ label: "Teams" }, { label: "Teams" }, { label: "Teams" }],
	"it-IT": [{ label: "squadre" }, { label: "squadre" }, { label: "squadre" }],
};
