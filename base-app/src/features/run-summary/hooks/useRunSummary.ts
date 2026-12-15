import { useCallback, useMemo } from "react";

import { useLocalSearchParams, useRouter } from "expo-router";

import {
	placeLine,
	runDate,
	runPayload,
	runTitle,
	useMyRuns,
	useSaveRun,
	watchLine,
} from "@/lib/data";
import { formatPace } from "@/lib/pace";
import { distanceMeters, IRunPoint, ROUTE, TREADMILL, useRunStore } from "@/lib/run";
import { IS_PREVIEW } from "@/constants/preview";
import { ROUTES } from "@/constants/routes";

import { FALLBACK_RESULT, RUN_SUMMARY_COPY } from "../constants";

import { useOpenRunArt } from "./useOpenRunArt";
import { useTeamRunSource } from "./useTeamRunSource";

export type IRunSummaryVariant = "summary" | "detail";
export type IRunPointsStatus = "valid" | "pending" | "invalid";

export interface ISplit {
	pace: string;
	// Largura relativa da barra (0–100); o km mais rápido é o maior
	width: number;
}

interface IRunSource {
	seconds: number;
	km: number;
	startedAt: Date | null;
	status: IRunPointsStatus;
	points: number;
	route: readonly (readonly [number, number])[];
	timedPoints: readonly IRunPoint[];
	savedId: string | null;
}

const MIN_ROUTE_POINTS = 2;
const EMPTY_RESULT = { seconds: 0, km: 0 } as const;
const KM = 1000;
const MIN_WIDTH = 40;

const provisionalPoints = (km: number): number => Math.floor(Math.min(km, 20) * 8);

// Parciais por km a partir dos pontos com horário (corrida feita neste aparelho)
const splitsOf = (points: readonly IRunPoint[]): ISplit[] => {
	const times: number[] = [];
	let meters = 0;
	let lastMark = points.at(0)?.t ?? 0;
	for (let i = 1; i < points.length; i++) {
		const prev = points.at(i - 1);
		const next = points.at(i);
		if (!prev || !next || next.resume) continue;
		meters += distanceMeters(prev, next);
		if (meters >= KM * (times.length + 1)) {
			times.push((next.t - lastMark) / 1000);
			lastMark = next.t;
		}
	}
	const fastest = Math.min(...times);
	return times.map((s) => ({
		pace: formatPace(s),
		width: Math.max(MIN_WIDTH, (fastest / s) * 100),
	}));
};

// Resumo/detalhe: a última corrida, uma do histórico (?id=) ou a de exemplo.
export const useRunSummary = (variant: IRunSummaryVariant) => {
	const router = useRouter();
	const params = useLocalSearchParams<{ mode?: string; id?: string; teamRun?: string }>();
	const lastResult = useRunStore((s) => s.lastResult);
	const { saved } = useMyRuns();
	const saveRun = useSaveRun();
	const isDetail = variant === "detail";
	const isGroup = params.mode === "team";
	const own = params.id ? saved.find((r) => r.id === params.id) : undefined;
	// Corrida de colega (aviso / Histórico › Equipe) ou a minha corrida com a equipe
	// (a que acabou de terminar também: assim aparece quem correu junto)
	const justRan = !params.id && lastResult?.mode === "team" ? lastResult.saved?.id : undefined;
	const teamRunId = params.teamRun ?? (own?.mode === "team" ? own.id : justRan);
	const team = useTeamRunSource(teamRunId);
	const mate = params.teamRun ? team.run : null;

	const source = useMemo((): IRunSource => {
		if (mate) {
			return {
				...mate,
				startedAt: new Date(mate.startedAt),
				timedPoints: [],
				savedId: mate.isYou ? mate.id : null,
			};
		}
		const fromHistory = own;
		if (fromHistory) {
			return {
				...fromHistory,
				startedAt: new Date(fromHistory.startedAt),
				timedPoints: [],
				savedId: fromHistory.id,
			};
		}
		// A última corrida só vale para ela mesma: aberta pelo Histórico (?id=),
		// nunca mostra outra corrida no lugar (só se for a mesma, ainda sem a lista)
		const isLastRun = !params.id || lastResult?.saved?.id === params.id;
		if (lastResult && lastResult.km > 0 && isLastRun) {
			return {
				seconds: lastResult.seconds,
				km: lastResult.km,
				startedAt: new Date(lastResult.finishedAt - lastResult.seconds * 1000),
				status: lastResult.saved?.status ?? "pending",
				// Esteira só com o iPhone vale metade (até o servidor confirmar)
				points:
					lastResult.saved?.points ??
					Math.floor(
						provisionalPoints(lastResult.km) *
							(lastResult.place === "treadmill" ? TREADMILL.pointsFactor : 1),
					),
				route: lastResult.points.map((p) => [p.lat, p.lng] as const),
				timedPoints: lastResult.points,
				savedId: lastResult.saved?.id ?? null,
			};
		}
		// Sem corrida (ex.: histórico ainda carregando): zeros no app real e a
		// corrida de exemplo do design só na prévia por link
		const fallback = IS_PREVIEW ? FALLBACK_RESULT : EMPTY_RESULT;
		return {
			...fallback,
			startedAt: null,
			status: "pending",
			points: provisionalPoints(fallback.km),
			route: [],
			timedPoints: [],
			savedId: null,
		};
	}, [mate, own, lastResult, params.id]);
	const runner = mate && !mate.isYou ? `${mate.name} · ` : "";
	// A corrida que acabou de terminar (ainda sem o histórico): esteira e foto
	const justPlace = { place: lastResult?.place, proof: Boolean(lastResult?.proofUri) };

	const splits = useMemo(() => splitsOf(source.timedPoints), [source.timedPoints]);
	const emptyMeta = IS_PREVIEW ? RUN_SUMMARY_COPY.demoMeta : "";
	const emptyTitle = IS_PREVIEW ? RUN_SUMMARY_COPY.morning : RUN_SUMMARY_COPY.titleDetail;

	// Corrida aberta pelo Histórico (ou de um aviso): a arte é desta corrida,
	// não da última que a pessoa fez
	const isOpenedRun = Boolean(params.id ?? params.teamRun);
	const openArt = useOpenRunArt(
		isOpenedRun && source.savedId && source.startedAt
			? {
					...source,
					id: source.savedId,
					startedAt: source.startedAt,
					mode: mate || own?.mode === "team" ? "team" : "dist",
					// Esteira: Compartilhar e Postar saem com a esteira (e o selo)
					place: own?.place,
					proof: own?.proof,
				}
			: null,
	);

	const goBack = useCallback(() => {
		if (router.canGoBack()) router.back();
		else router.replace(ROUTES.HOME);
	}, [router]);

	return {
		isGroup,
		isDetail,
		title: isDetail || isGroup ? RUN_SUMMARY_COPY.titleDetail : RUN_SUMMARY_COPY.titleDone,
		meta: source.startedAt
			? `${runDate(source.startedAt)}${watchLine(own ?? {})}${placeLine(own ?? justPlace)}`
			: emptyMeta,
		runTitle: source.startedAt ? `${runner}${runTitle(source.startedAt)}` : emptyTitle,
		// Fotos de quem correu (no fim do percurso de cada um)
		pins: team.pins,
		// Percurso de cada colega que correu junto
		trails: team.trails,
		people: team.people,
		// Corrida de outra pessoa não vai para o meu Compartilhar
		canShare: !mate || mate.isYou,
		// Para comparar com a última vez no mesmo percurso (só as minhas)
		startedAt: source.startedAt,
		runId: source.savedId,
		seconds: source.seconds,
		km: source.km,
		points: source.points,
		status: source.status,
		splits,
		isSaving: saveRun.isPending,
		route: source.route.length >= MIN_ROUTE_POINTS || !IS_PREVIEW ? source.route : ROUTE,
		goBack,
		share: () => {
			openArt(ROUTES.RUN_SHARE);
		},
		post: () => {
			openArt(ROUTES.RUN_POST);
		},
		save: () => {
			if (lastResult && !lastResult.saved && !params.id && !saveRun.isPending) {
				saveRun.mutate(runPayload(lastResult));
			}
			router.replace(ROUTES.HOME);
		},
		openDetail: () => {
			router.push({
				pathname: ROUTES.RUN_DETAIL,
				params: source.savedId ? { id: source.savedId } : {},
			});
		},
	};
};
