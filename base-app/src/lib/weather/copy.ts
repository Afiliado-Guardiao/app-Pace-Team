import { localize } from "@/i18n";

import { WEATHER_TRANSLATIONS } from "./translations";

// Textos em português (base); as outras línguas ficam em translations.ts
export const WEATHER_PT = {
	labels: {
		cloudy: "Nublado",
		day: "Ensolarado",
		hot: "Calor",
		cold: "Frio",
		night: "Noite",
		rain: "Chuva",
		storm: "Chuva forte",
	},
	credit: "Previsão: MET Norway (met.no)",
} as const;

export const WEATHER_COPY = localize(WEATHER_PT, WEATHER_TRANSLATIONS);
