import type { ICopyTranslations } from "@/i18n";

import type { BUDDY_LIVE_PT, IDLE_STEPS_PT } from "./index";

export const BUDDY_LIVE_TRANSLATIONS: ICopyTranslations<typeof BUDDY_LIVE_PT> = {
	"en-US": {
		solo: "Run solo",
		team: "With the team",
		less: "Lower the goal",
		more: "Raise the goal",
		later: "Not now",
		buddy: "Tap Buddy",
		marathon: { title: "A full marathon?!", subtitle: "Total respect. Hydrate and let's go." },
		half: { title: "Half marathon?!", subtitle: "An athlete's goal. Take it easy on the pace." },
		high: {
			title: (km) => `Wow, ${km} km?!`,
			subtitle: "Big goal. The team will feel this workout.",
		},
		start: { title: "Ready to run?", subtitle: "Pick your goal and how you'll go." },
	},
	"es-ES": {
		solo: "Correr solo",
		team: "Con el equipo",
		less: "Bajar la meta",
		more: "Subir la meta",
		later: "Ahora no",
		buddy: "Tocar a Buddy",
		marathon: { title: "¿¡Un maratón entero?!", subtitle: "Respeto total. Hidrátate y vamos." },
		half: {
			title: "¿¡Media maratón?!",
			subtitle: "Meta de atleta. Tómatelo con calma en el ritmo.",
		},
		high: {
			title: (km) => `¿¡Guau, ${km} km?!`,
			subtitle: "Meta alta. El equipo va a notar este entrenamiento.",
		},
		start: { title: "¿Vamos a correr?", subtitle: "Elige la meta y cómo vas." },
	},
	"fr-FR": {
		solo: "Courir seul",
		team: "Avec l'équipe",
		less: "Baisser l'objectif",
		more: "Augmenter l'objectif",
		later: "Pas maintenant",
		buddy: "Toucher Buddy",
		marathon: {
			title: "Un marathon entier ?!",
			subtitle: "Respect total. Hydratez-vous et c'est parti.",
		},
		half: {
			title: "Semi-marathon ?!",
			subtitle: "Objectif d'athlète. Allez-y doucement sur l'allure.",
		},
		high: {
			title: (km) => `Waouh, ${km} km ?!`,
			subtitle: "Gros objectif. L'équipe va sentir cet entraînement.",
		},
		start: { title: "On va courir ?", subtitle: "Choisissez l'objectif et comment vous y allez." },
	},
	"de-DE": {
		solo: "Allein laufen",
		team: "Mit dem Team",
		less: "Ziel senken",
		more: "Ziel erhöhen",
		later: "Jetzt nicht",
		buddy: "Buddy antippen",
		marathon: { title: "Ein ganzer Marathon?!", subtitle: "Voller Respekt. Trink was und los." },
		half: {
			title: "Halbmarathon?!",
			subtitle: "Ein Ziel für Athleten. Geh es beim Pace ruhig an.",
		},
		high: {
			title: (km) => `Wow, ${km} km?!`,
			subtitle: "Hohes Ziel. Das Team wird dieses Training spüren.",
		},
		start: { title: "Laufen wir?", subtitle: "Wähl dein Ziel und wie du läufst." },
	},
	"it-IT": {
		solo: "Corri da solo",
		team: "Con la squadra",
		less: "Abbassa l'obiettivo",
		more: "Alza l'obiettivo",
		later: "Non ora",
		buddy: "Tocca Buddy",
		marathon: { title: "Una maratona intera?!", subtitle: "Rispetto totale. Idratati e via." },
		half: { title: "Mezza maratona?!", subtitle: "Obiettivo da atleta. Vai con calma sul passo." },
		high: {
			title: (km) => `Wow, ${km} km?!`,
			subtitle: "Obiettivo alto. La squadra sentirà questo allenamento.",
		},
		start: { title: "Andiamo a correre?", subtitle: "Scegli l'obiettivo e come vai." },
	},
};

// Mesma ordem dos passos (curioso, inquieto ×3, com sono, dormindo)
export const IDLE_STEPS_TRANSLATIONS: ICopyTranslations<typeof IDLE_STEPS_PT> = {
	"en-US": [
		{ title: "So, shall we?", subtitle: "I'm waiting for you to pick." },
		{ title: "I'm getting restless!", subtitle: "The goal won't run itself." },
		{ title: "I'm getting restless!", subtitle: "The goal won't run itself." },
		{ title: "I'm getting restless!", subtitle: "The goal won't run itself." },
		{ title: "I'm getting sleepy…", subtitle: "If we don't run, I'll nod off." },
		{ title: "Zzz…", subtitle: "Tap me to wake me up." },
	],
	"es-ES": [
		{ title: "¿Y bien, vamos?", subtitle: "Estoy esperando que elijas." },
		{ title: "¡Me estoy poniendo inquieto!", subtitle: "La meta no se corre sola." },
		{ title: "¡Me estoy poniendo inquieto!", subtitle: "La meta no se corre sola." },
		{ title: "¡Me estoy poniendo inquieto!", subtitle: "La meta no se corre sola." },
		{ title: "Me está entrando sueño…", subtitle: "Si no corremos, me duermo." },
		{ title: "Zzz…", subtitle: "Tócame para despertarme." },
	],
	"fr-FR": [
		{ title: "Alors, on y va ?", subtitle: "J'attends que vous choisissiez." },
		{ title: "Je m'impatiente !", subtitle: "L'objectif ne va pas se courir tout seul." },
		{ title: "Je m'impatiente !", subtitle: "L'objectif ne va pas se courir tout seul." },
		{ title: "Je m'impatiente !", subtitle: "L'objectif ne va pas se courir tout seul." },
		{ title: "J'ai un peu sommeil…", subtitle: "Si on ne court pas, je fais une sieste." },
		{ title: "Zzz…", subtitle: "Touchez-moi pour me réveiller." },
	],
	"de-DE": [
		{ title: "Na, los geht's?", subtitle: "Ich warte, dass du wählst." },
		{ title: "Ich werde unruhig!", subtitle: "Das Ziel läuft sich nicht von allein." },
		{ title: "Ich werde unruhig!", subtitle: "Das Ziel läuft sich nicht von allein." },
		{ title: "Ich werde unruhig!", subtitle: "Das Ziel läuft sich nicht von allein." },
		{ title: "Ich werde müde…", subtitle: "Wenn wir nicht laufen, nick ich ein." },
		{ title: "Zzz…", subtitle: "Tipp mich an, um mich zu wecken." },
	],
	"it-IT": [
		{ title: "Allora, andiamo?", subtitle: "Aspetto che tu scelga." },
		{ title: "Sto diventando irrequieto!", subtitle: "L'obiettivo non si corre da solo." },
		{ title: "Sto diventando irrequieto!", subtitle: "L'obiettivo non si corre da solo." },
		{ title: "Sto diventando irrequieto!", subtitle: "L'obiettivo non si corre da solo." },
		{ title: "Ho un po' di sonno…", subtitle: "Se non corriamo, mi appisolo." },
		{ title: "Zzz…", subtitle: "Toccami per svegliarmi." },
	],
};
