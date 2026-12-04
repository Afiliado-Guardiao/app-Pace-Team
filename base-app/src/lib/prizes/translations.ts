import type { ICopyTranslations } from "@/i18n";

import type { PRIZES_PT } from "./catalog";

// Título e regra de cada prêmio (as regras das medalhas seguem as de lib/pace)
export const PRIZES_TRANSLATIONS: ICopyTranslations<typeof PRIZES_PT> = {
	"en-US": {
		top5: { title: "City Top 5", rule: "Finish a week in the Top 5" },
		cem_km: { title: "100 km", rule: "Reach 100 km in total" },
		madrugador: { title: "Early Bird", rule: "Run before 6 a.m." },
		constancia: { title: "Consistency", rule: "40 km in one week" },
		ritmo: { title: "Rhythm", rule: "5 workouts in one week" },
		explosao: { title: "Explosion", rule: "Beat your 5 km record" },
		team_top5: {
			title: "Team Top 5",
			rule: "Finish a week among the 5 best teams in the city",
		},
		team_streak: { title: "8 weeks in a row", rule: "Run together 8 weeks in a row" },
		team_km: { title: "1,000 km", rule: "The team reaches 1,000 km" },
		team_record: { title: "Record", rule: "Beat the team's points record in one week" },
	},
	"es-ES": {
		top5: { title: "Top 5 de la ciudad", rule: "Cerrar una semana en el Top 5" },
		cem_km: { title: "100 km", rule: "Sumar 100 km" },
		madrugador: { title: "Madrugador", rule: "Correr antes de las 6 h" },
		constancia: { title: "Constancia", rule: "40 km en una semana" },
		ritmo: { title: "Ritmo", rule: "5 entrenamientos en una semana" },
		explosao: { title: "Explosión", rule: "Batir tu récord de 5 km" },
		team_top5: {
			title: "Top 5 del equipo",
			rule: "Cerrar una semana entre los 5 mejores equipos de la ciudad",
		},
		team_streak: { title: "8 semanas seguidas", rule: "Correr juntos 8 semanas seguidas" },
		team_km: { title: "1.000 km", rule: "Que el equipo sume 1.000 km" },
		team_record: { title: "Récord", rule: "Batir el récord de puntos del equipo en una semana" },
	},
	"fr-FR": {
		top5: { title: "Top 5 de la ville", rule: "Finir une semaine dans le Top 5" },
		cem_km: { title: "100 km", rule: "Cumuler 100 km" },
		madrugador: { title: "Lève-tôt", rule: "Courir avant 6 h" },
		constancia: { title: "Régularité", rule: "40 km en une semaine" },
		ritmo: { title: "Rythme", rule: "5 entraînements en une semaine" },
		explosao: { title: "Explosion", rule: "Battre votre record sur 5 km" },
		team_top5: {
			title: "Top 5 de l'équipe",
			rule: "Finir une semaine parmi les 5 meilleures équipes de la ville",
		},
		team_streak: {
			title: "8 semaines d'affilée",
			rule: "Courir ensemble 8 semaines d'affilée",
		},
		team_km: { title: "1 000 km", rule: "L'équipe cumule 1 000 km" },
		team_record: {
			title: "Record",
			rule: "Battre le record de points de l'équipe en une semaine",
		},
	},
	"de-DE": {
		top5: { title: "Top 5 der Stadt", rule: "Eine Woche in den Top 5 beenden" },
		cem_km: { title: "100 km", rule: "100 km sammeln" },
		madrugador: { title: "Frühaufsteher", rule: "Vor 6 Uhr laufen" },
		constancia: { title: "Beständigkeit", rule: "40 km in einer Woche" },
		ritmo: { title: "Rhythmus", rule: "5 Trainings in einer Woche" },
		explosao: { title: "Explosion", rule: "Deinen 5-km-Rekord brechen" },
		team_top5: {
			title: "Team-Top-5",
			rule: "Eine Woche unter den 5 besten Teams der Stadt beenden",
		},
		team_streak: { title: "8 Wochen am Stück", rule: "8 Wochen am Stück zusammen laufen" },
		team_km: { title: "1.000 km", rule: "Das Team sammelt 1.000 km" },
		team_record: {
			title: "Rekord",
			rule: "Den Punkterekord des Teams in einer Woche brechen",
		},
	},
	"it-IT": {
		top5: { title: "Top 5 della città", rule: "Chiudere una settimana nella Top 5" },
		cem_km: { title: "100 km", rule: "Totalizzare 100 km" },
		madrugador: { title: "Mattiniero", rule: "Correre prima delle 6" },
		constancia: { title: "Costanza", rule: "40 km in una settimana" },
		ritmo: { title: "Ritmo", rule: "5 allenamenti in una settimana" },
		explosao: { title: "Esplosione", rule: "Battere il tuo record sui 5 km" },
		team_top5: {
			title: "Top 5 della squadra",
			rule: "Chiudere una settimana tra le 5 migliori squadre della città",
		},
		team_streak: {
			title: "8 settimane di fila",
			rule: "Correre insieme 8 settimane di fila",
		},
		team_km: { title: "1.000 km", rule: "La squadra totalizza 1.000 km" },
		team_record: {
			title: "Record",
			rule: "Battere il record di punti della squadra in una settimana",
		},
	},
};
