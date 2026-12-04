import type { ICopyTranslations } from "@/i18n";

import type { MEDALS_PT } from "./medals";

// Medalhas: mesmos itens, na mesma ordem (só nome e regra mudam)
export const MEDALS_TRANSLATIONS: ICopyTranslations<typeof MEDALS_PT> = {
	"en-US": [
		{ label: "City Top 5", rule: "Finish a week in the Top 5" },
		{ label: "100 km", rule: "Reach 100 km in total" },
		{ label: "Early Bird", rule: "Run before 6 a.m." },
		{ label: "Consistency", rule: "40 km in one week" },
		{ label: "Rhythm", rule: "5 workouts in one week" },
		{ label: "Explosion", rule: "Beat your 5 km record" },
	],
	"es-ES": [
		{ label: "Top 5 ciudad", rule: "Cerrar una semana en el Top 5" },
		{ label: "100 km", rule: "Sumar 100 km" },
		{ label: "Madrugador", rule: "Correr antes de las 6 h" },
		{ label: "Constancia", rule: "40 km en una semana" },
		{ label: "Ritmo", rule: "5 entrenamientos en una semana" },
		{ label: "Explosión", rule: "Batir tu récord de 5 km" },
	],
	"fr-FR": [
		{ label: "Top 5 ville", rule: "Finir une semaine dans le Top 5" },
		{ label: "100 km", rule: "Cumuler 100 km" },
		{ label: "Lève-tôt", rule: "Courir avant 6 h" },
		{ label: "Régularité", rule: "40 km en une semaine" },
		{ label: "Rythme", rule: "5 entraînements en une semaine" },
		{ label: "Explosion", rule: "Battre votre record sur 5 km" },
	],
	"de-DE": [
		{ label: "Top 5 Stadt", rule: "Eine Woche in den Top 5 beenden" },
		{ label: "100 km", rule: "100 km sammeln" },
		{ label: "Frühaufsteher", rule: "Vor 6 Uhr laufen" },
		{ label: "Beständigkeit", rule: "40 km in einer Woche" },
		{ label: "Rhythmus", rule: "5 Trainings in einer Woche" },
		{ label: "Explosion", rule: "Deinen 5-km-Rekord brechen" },
	],
	"it-IT": [
		{ label: "Top 5 città", rule: "Chiudere una settimana nella Top 5" },
		{ label: "100 km", rule: "Totalizzare 100 km" },
		{ label: "Mattiniero", rule: "Correre prima delle 6" },
		{ label: "Costanza", rule: "40 km in una settimana" },
		{ label: "Ritmo", rule: "5 allenamenti in una settimana" },
		{ label: "Esplosione", rule: "Battere il tuo record sui 5 km" },
	],
};
