import { formatDistance, formatDuration, formatPace } from "@/lib/pace";
import { ITeamGame, ITeamGamePlayer } from "@/lib/supabase";

import { RESULT_COPY } from "./constants";

export interface IResultRow {
	id: string;
	name: string;
	isYou: boolean;
	isDone: boolean;
	// O que precisava cumprir
	goal: string;
	// O que fez ("" = sem essa informação)
	ran: string;
	points: string;
}

const goalOf = (p: ITeamGamePlayer): string =>
	p.km != null && p.pace != null
		? RESULT_COPY.goalText(p.km, formatDuration(p.km * p.pace), formatPace(p.pace))
		: "—";

const ranOf = (p: ITeamGamePlayer): string => {
	if (p.runKm === undefined) return "";
	if (p.runKm == null || p.runSeconds == null) return RESULT_COPY.notRun;
	const pace = p.runKm > 0 ? ` (${formatPace(p.runSeconds / p.runKm)}/km)` : "";
	return `${RESULT_COPY.ranText(formatDistance(p.runKm), formatDuration(p.runSeconds))}${pace}`;
};

export const gamePointsText = (points: number): string =>
	`${points < 0 ? "−" : "+"}${String(Math.abs(points))} ${RESULT_COPY.pts}`;

// Resultado de cada um: o desafio, o que fez e os pontos (você primeiro)
export const resultRows = (game: ITeamGame): IResultRow[] =>
	[...game.players]
		.sort((a, b) => Number(b.isYou) - Number(a.isYou) || a.slot - b.slot)
		.map((p) => ({
			id: p.userId,
			name: p.isYou ? RESULT_COPY.you : p.name,
			isYou: p.isYou,
			isDone: p.status === "done",
			goal: goalOf(p),
			ran: ranOf(p),
			points: p.points == null ? "" : gamePointsText(p.points),
		}));
