import { IBuddyAct } from "@/lib/buddy/constants";

import { BUDDY_LIVE_COPY } from "./constants";

// Mesmas falas do cartão do iPhone (targets/buddy-widget/_shared/BuddySpeech.swift)
export const speechOf = (km: number): { title: string; subtitle: string } => {
	const c = BUDDY_LIVE_COPY;
	if (km >= 42) return { title: c.marathon.title, subtitle: c.marathon.subtitle };
	if (km >= 21) return { title: c.half.title, subtitle: c.half.subtitle };
	if (km >= 15) return { title: c.high.title(String(km)), subtitle: c.high.subtitle };
	return { title: c.start.title, subtitle: c.start.subtitle };
};

// Reação à meta: quanto maior, mais animado; diminuindo, uma piscadinha
export const actForGoal = (km: number, delta: number): IBuddyAct => {
	if (delta < 0) return "wink";
	if (km >= 42) return "celebrate";
	if (km >= 21) return "armsUp";
	if (km >= 15) return "impressed";
	if (km >= 10) return "excited";
	return "wave";
};

// Cada toque no Buddy faz o próximo gesto
export const TAP_ACTS: readonly IBuddyAct[] = [
	"wave",
	"wink",
	"armsUp",
	"curious",
	"excited",
	"tilt",
	"impressed",
	"salute",
	"shake",
	"celebrate",
];

// Passos de quando ninguém toca (falas em constants)
export type { IIdleStep } from "./constants";
export { IDLE_STEPS } from "./constants";
