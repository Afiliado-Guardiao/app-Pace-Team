import type { ICopyTranslations } from "@/i18n";

import type { WEATHER_PT } from "./copy";

export const WEATHER_TRANSLATIONS: ICopyTranslations<typeof WEATHER_PT> = {
	"en-US": {
		labels: {
			cloudy: "Cloudy",
			day: "Sunny",
			hot: "Hot",
			cold: "Cold",
			night: "Night",
			rain: "Rain",
			storm: "Heavy rain",
		},
		credit: "Forecast: MET Norway (met.no)",
	},
	"es-ES": {
		labels: {
			cloudy: "Nublado",
			day: "Soleado",
			hot: "Calor",
			cold: "Frío",
			night: "Noche",
			rain: "Lluvia",
			storm: "Lluvia fuerte",
		},
		credit: "Previsión: MET Norway (met.no)",
	},
	"fr-FR": {
		labels: {
			cloudy: "Nuageux",
			day: "Ensoleillé",
			hot: "Chaud",
			cold: "Froid",
			night: "Nuit",
			rain: "Pluie",
			storm: "Forte pluie",
		},
		credit: "Prévisions : MET Norway (met.no)",
	},
	"de-DE": {
		labels: {
			cloudy: "Bewölkt",
			day: "Sonnig",
			hot: "Heiß",
			cold: "Kalt",
			night: "Nacht",
			rain: "Regen",
			storm: "Starkregen",
		},
		credit: "Vorhersage: MET Norway (met.no)",
	},
	"it-IT": {
		labels: {
			cloudy: "Nuvoloso",
			day: "Soleggiato",
			hot: "Caldo",
			cold: "Freddo",
			night: "Notte",
			rain: "Pioggia",
			storm: "Pioggia forte",
		},
		credit: "Previsioni: MET Norway (met.no)",
	},
};
