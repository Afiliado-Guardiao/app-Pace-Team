import type { ICopyTranslations } from "@/i18n";

import type { HYDRATION_PUSH_PT } from "./notifications";

export const HYDRATION_PUSH_TRANSLATIONS: ICopyTranslations<typeof HYDRATION_PUSH_PT> = {
	"en-US": {
		postRun: (amount) => `Drink about ${amount} little by little. Tap to see the math.`,
		preRun: "Your run is coming up. Get your hydration ready!",
		messages: [
			"Time to hydrate! Your Buddy is reminding you.",
			"How about a glass of water now? Bud says thanks.",
			"You haven't logged water in a while. Time for a sip?",
		],
		left: (amount) => `You still need to drink ${amount} of water today. Had some yet?`,
		goal: (amount) => `Your water goal is about ${amount} a day. Had a glass just now?`,
	},
	"es-ES": {
		postRun: (amount) => `Bebe unos ${amount} poco a poco. Toca para ver el cálculo.`,
		preRun: "Tu carrera se acerca. ¡Prepara tu hidratación!",
		messages: [
			"¡Hora de hidratarte! Tu Buddy te lo recuerda.",
			"¿Qué tal un vaso de agua ahora? Bud te lo agradece.",
			"Llevas un rato sin registrar agua. ¿Un sorbo?",
		],
		left: (amount) => `Te falta beber ${amount} de agua hoy. ¿Ya bebiste?`,
		goal: (amount) => `Tu meta de agua es de unos ${amount} al día. ¿Ya bebiste un vaso ahora?`,
	},
	"fr-FR": {
		postRun: (amount) => `Buvez environ ${amount} petit à petit. Touchez pour voir le calcul.`,
		preRun: "Votre course approche. Préparez votre hydratation !",
		messages: [
			"C'est l'heure de vous hydrater ! Votre Buddy vous le rappelle.",
			"Un verre d'eau maintenant ? Bud vous dit merci.",
			"Ça fait un moment que vous n'avez pas enregistré d'eau. Une gorgée ?",
		],
		left: (amount) => `Il vous reste ${amount} d'eau à boire aujourd'hui. Vous avez bu ?`,
		goal: (amount) =>
			`Votre objectif d'eau est d'environ ${amount} par jour. Un verre maintenant ?`,
	},
	"de-DE": {
		postRun: (amount) => `Trink nach und nach etwa ${amount}. Tippe, um die Rechnung zu sehen.`,
		preRun: "Dein Lauf steht bevor. Denk ans Trinken!",
		messages: [
			"Zeit zu trinken! Dein Buddy erinnert dich.",
			"Wie wär's jetzt mit einem Glas Wasser? Bud sagt danke.",
			"Du hast schon eine Weile kein Wasser eingetragen. Ein Schluck?",
		],
		left: (amount) => `Dir fehlen heute noch ${amount} Wasser. Schon getrunken?`,
		goal: (amount) => `Dein Wasserziel liegt bei etwa ${amount} am Tag. Gerade ein Glas getrunken?`,
	},
	"it-IT": {
		postRun: (amount) => `Bevi circa ${amount} poco alla volta. Tocca per vedere il calcolo.`,
		preRun: "La tua corsa si avvicina. Prepara l'idratazione!",
		messages: [
			"È ora di idratarti! Il tuo Buddy te lo ricorda.",
			"Che ne dici di un bicchiere d'acqua adesso? Bud ringrazia.",
			"È da un po' che non registri acqua. Un sorso?",
		],
		left: (amount) => `Ti restano da bere ${amount} di acqua oggi. Hai già bevuto?`,
		goal: (amount) =>
			`Il tuo obiettivo d'acqua è di circa ${amount} al giorno. Bevuto un bicchiere ora?`,
	},
};
