// Converte o que vem do Supabase para os formatos que as telas já usam.
import { ImageSourcePropType } from "react-native";

import {
	distanceParts,
	formatDurationText,
	formatPace,
	IFeedPost,
	IRankedTeam,
	IRun,
	ITeamMember,
	PHOTOS,
	POST_SAMPLE_PHOTOS,
} from "@/lib/pace";
import {
	avatarUrlOf,
	cleanCrew,
	IFeedRow,
	ISavedRun,
	ITeamMemberStat,
	ITeamRankingEntry,
	postPhotoUrl,
} from "@/lib/supabase";

import { DATA_COPY } from "./copy";
import { toCrewRunner } from "./useRunCrew";

const NOON = 12;
const EVENING = 18;
const DAY_MS = 86_400_000;
// Miniaturas das corridas no histórico (fotos da marca, em rodízio)
const RUN_PHOTOS = [
	PHOTOS.runnerCitySunset,
	PHOTOS.teamTrack,
	PHOTOS.runnerMountain,
	PHOTOS.citySkylineDusk,
];

const pad2 = (n: number): string => String(n).padStart(2, "0");
const clock = (d: Date): string => `${pad2(d.getHours())}:${pad2(d.getMinutes())}`;

export const runTitle = (date: Date): string => {
	const hour = date.getHours();
	if (hour < NOON) return DATA_COPY.morning;
	return hour < EVENING ? DATA_COPY.afternoon : DATA_COPY.night;
};

// "Hoje · 06:42", "Ontem · 18:30" ou "Sex, 9 out · 18:30"
export const runDate = (date: Date, now = new Date()): string => {
	const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
	const time = date.getTime();
	if (time >= startOfToday) return `${DATA_COPY.today} · ${clock(date)}`;
	if (time >= startOfToday - DAY_MS) return `${DATA_COPY.yesterday} · ${clock(date)}`;
	const weekday = DATA_COPY.weekdays[date.getDay()] ?? "";
	const month = DATA_COPY.months[date.getMonth()] ?? "";
	return `${DATA_COPY.dayDate(weekday, date.getDate(), month)} · ${clock(date)}`;
};

// "Desde mar 2026"
export const sinceLabel = (iso: string): string => {
	const d = new Date(iso);
	return DATA_COPY.since(DATA_COPY.months[d.getMonth()] ?? "", d.getFullYear());
};

export const toRun = (run: ISavedRun, index: number): IRun => {
	const date = new Date(run.startedAt);
	return {
		id: run.id,
		title: runTitle(date),
		date: runDate(date),
		km: distanceParts(run.km).value,
		unit: distanceParts(run.km).unit,
		time: formatDurationText(run.seconds),
		pace: formatPace(run.km > 0 ? run.seconds / run.km : 0),
		pts: run.points,
		status: run.status,
		image: RUN_PHOTOS[index % RUN_PHOTOS.length] ?? PHOTOS.runnerCitySunset,
		route: run.route,
		isWatch: run.source === "watch",
		hr: run.avgHr ?? null,
		place: run.place,
		proof: run.proof,
	};
};

// " · Esteira" / " · Esteira · Comprovada" (detalhe da corrida)
export const placeLine = (run: { place?: string; proof?: boolean }): string => {
	if (run.place !== "treadmill") return "";
	return run.proof ? DATA_COPY.treadmillProof : DATA_COPY.treadmill;
};

// " · Relógio · 152 bpm" (detalhe e lista de corridas que vieram do relógio)
export const watchLine = (run: { source?: string; avgHr?: number | null }): string => {
	if (run.source !== "watch") return "";
	return run.avgHr ? `${DATA_COPY.watch} · ${String(run.avgHr)} bpm` : DATA_COPY.watch;
};

export const toTeamMember = (m: ITeamMemberStat): ITeamMember => ({
	id: m.id,
	name: m.name || DATA_COPY.athlete,
	role: m.role === "captain" ? "Capitão" : "Atleta",
	km: m.km,
	pts: m.points,
	you: m.isYou,
	avatarUrl: m.avatarPath ? avatarUrlOf(m.avatarPath) : null,
});

export const toRankedTeam = (t: ITeamRankingEntry): IRankedTeam => ({
	id: t.id,
	name: t.name,
	city: t.city,
	points: t.points,
	km: t.km,
	delta: t.delta,
	you: t.isYou,
	logoUrl: t.logoUrl,
});

const postImage = (row: IFeedRow): ImageSourcePropType =>
	row.imagePath
		? { uri: postPhotoUrl(row.imagePath) }
		: (POST_SAMPLE_PHOTOS[row.sample ?? 0] ?? POST_SAMPLE_PHOTOS[0]);

const postTime = (iso: string): string => {
	const minutes = Math.round((Date.now() - new Date(iso).getTime()) / 60_000);
	if (minutes < 1) return DATA_COPY.now;
	if (minutes < 60) return `${String(minutes)} min`;
	const hours = Math.round(minutes / 60);
	return hours < 24 ? `${String(hours)} h` : (runDate(new Date(iso)).split(" · ")[0] ?? "");
};

export const toFeedPost = (row: IFeedRow): IFeedPost => ({
	id: row.id,
	authorId: row.authorId,
	isMine: row.isMine,
	imagePath: row.imagePath,
	image: postImage(row),
	art: {
		seconds: row.seconds,
		km: row.km,
		// O Bud do autor vai na bolinha dele (o do post ou, nos antigos, o de hoje)
		layers: { ...row.layers, bud: row.layers.bud ?? row.authorLook },
		route: row.route ?? [],
		crew: row.crew ?? [],
		runners: cleanCrew(row.runCrew).map(toCrewRunner),
	},
	name: row.name || DATA_COPY.athlete,
	avatarUrl: row.avatarPath ? avatarUrlOf(row.avatarPath) : null,
	team: row.team,
	teamId: row.teamId,
	teamLogo: row.teamLogo ?? null,
	isTeamPost: row.scope === "team",
	runPlace: row.runPlace === "treadmill" ? "treadmill" : "street",
	runProof: row.runProof === true,
	rank: row.teamRank ?? 0,
	up: true,
	time: postTime(row.createdAt),
	likes: row.likes,
	isLiked: row.isLiked,
	comments: 0,
	caption: row.caption,
});
