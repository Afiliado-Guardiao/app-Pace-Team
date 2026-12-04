import { localize } from "@/i18n";

import { HYDRO_NOTICE_TRANSLATIONS } from "./translations";

// Pop-up da água depois da corrida, em português (base); outras línguas em translations.ts
export const HYDRO_NOTICE_PT = {
	title: "Água depois da corrida",
	log: (ml: string): string => `Bebi ${ml} agora`,
	open: "Abrir o PACE HYDRATION",
	close: "Fechar",
	lead: "Beba cerca de",
	how: "aos poucos, nas próximas 2 a 4 horas",
	why: "Por que esse valor",
	personal:
		"A conta usa a sua taxa de suor da pesagem e o tempo da corrida. Repõe um pouco mais do que você perdeu (125%).",
	estimated:
		"A conta usa o tempo da corrida, o seu pace, o peso e a temperatura. Repõe o que você perdeu de suor.",
	note: "É uma estimativa, não uma orientação médica. Beba pela sede e não force.",
	// Linhas da conta
	ran: (when: string): string => `Você correu${when}`,
	at: (hour: string): string => ` às ${hour}`,
	distanceIn: (distance: string, duration: string): string => `${distance} em ${duration}`,
	pace: "Pace",
	temperature: "Temperatura",
	weight: "Seu peso",
	sweatPersonal: "Seu suor (pela sua pesagem)",
	sweatEstimated: "Suor estimado",
	perHour: (liters: string): string => `${liters} L por hora`,
	lost: "Você perdeu cerca de",
} as const;

export const HYDRO_NOTICE_COPY = localize(HYDRO_NOTICE_PT, HYDRO_NOTICE_TRANSLATIONS);
