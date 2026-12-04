import { IBuddyAct } from "@/lib/buddy/constants";
import { localize } from "@/i18n";

import { BUDDY_LIVE_TRANSLATIONS, IDLE_STEPS_TRANSLATIONS } from "./translations";

// Textos do Buddy vivo (botões e falas, as mesmas do cartão do iPhone), em
// português (base); as outras línguas ficam em translations.ts
export const BUDDY_LIVE_PT = {
	solo: "Correr sozinho",
	team: "Com a equipe",
	less: "Diminuir a meta",
	more: "Aumentar a meta",
	later: "Agora não",
	buddy: "Tocar no Buddy",
	marathon: { title: "Uma maratona inteira?!", subtitle: "Respeito total. Hidrata e bora." },
	half: { title: "Meia maratona?!", subtitle: "Meta de atleta. Vai com calma no ritmo." },
	high: {
		title: (km: string): string => `Uau, ${km} km?!`,
		subtitle: "Meta alta. O time vai sentir esse treino.",
	},
	start: { title: "Bora correr?", subtitle: "Escolhe a meta e como você vai." },
} as const;

export const BUDDY_LIVE_COPY = localize(BUDDY_LIVE_PT, BUDDY_LIVE_TRANSLATIONS);

export interface IIdleStep {
	// Quanto tempo sem toque até este momento (ms)
	at: number;
	act: IBuddyAct;
	title: string;
	subtitle: string;
	isAsleep?: boolean;
	// Vibra de leve para cobrar uma atitude
	isNudge?: boolean;
}

const RESTLESS = {
	title: "Tô ficando inquieto!",
	subtitle: "A meta não se corre sozinha.",
} as const;

// Ninguém tocou: curioso, depois inquieto cobrando, depois com sono até dormir
export const IDLE_STEPS_PT: readonly IIdleStep[] = [
	{ at: 5000, act: "curious", title: "E aí, bora?", subtitle: "Tô esperando você escolher." },
	{ at: 10000, act: "shake", ...RESTLESS, isNudge: true },
	{ at: 12500, act: "tilt", ...RESTLESS },
	{ at: 14500, act: "shake", ...RESTLESS, isNudge: true },
	{
		at: 19000,
		act: "peek",
		title: "Tô com soninho…",
		subtitle: "Se a gente não correr, eu cochilo.",
		isAsleep: true,
	},
	{
		at: 24000,
		act: "sleep",
		title: "Zzz…",
		subtitle: "Toca em mim pra me acordar.",
		isAsleep: true,
	},
];

// A fala é lida na hora de desenhar (segue a língua escolhida)
export const IDLE_STEPS = localize(IDLE_STEPS_PT, IDLE_STEPS_TRANSLATIONS);
