import { Linking } from "react-native";

import {
	aggregateRecord,
	ExerciseType,
	getSdkStatus,
	initialize,
	Permission,
	readRecords,
	RecordResult,
	requestExerciseRoute,
	requestPermission,
	SdkAvailabilityStatus,
} from "react-native-health-connect";

import { healthAppName } from "./healthApps";
import { IHealthAccess, IHealthWorkout } from "./types";

// Android: as corridas do relógio chegam pelo Health Connect (o "app Saúde"
// do Google). Samsung Health, Garmin, Xiaomi, Wear OS etc. mandam para lá.
type ISession = RecordResult<"ExerciseSession">;
type IRange = Parameters<typeof readRecords>[1]["timeRangeFilter"];

const HEALTH_CONNECT = "com.google.android.apps.healthdata";
const STORE_URL = `market://details?id=${HEALTH_CONNECT}&url=healthconnect%3A%2F%2Fonboarding`;
// Só leitura: o PACE TEAM não escreve nada no Health Connect
const READ: Permission[] = [
	{ accessType: "read", recordType: "ExerciseSession" },
	{ accessType: "read", recordType: "Distance" },
	{ accessType: "read", recordType: "HeartRate" },
];
const RUNS: readonly number[] = [ExerciseType.RUNNING, ExerciseType.RUNNING_TREADMILL];
// Busca até este tanto de treinos por vez (dá e sobra para alguns dias)
const MAX_WORKOUTS = 60;

let isReady = false;

// Health Connect instalado e ligado (do Android 9 ao 13 é um app da Play Store)
const ensureReady = async (): Promise<boolean> => {
	if (isReady) return true;
	const status = await getSdkStatus().catch(() => SdkAvailabilityStatus.SDK_UNAVAILABLE);
	if (status !== SdkAvailabilityStatus.SDK_AVAILABLE) return false;
	isReady = await initialize().catch(() => false);
	return isReady;
};

// O pedido de acesso decide (Health Connect ausente leva à Play Store)
export const isHealthAvailable = (): boolean => true;

// Abre a tela do Health Connect para o corredor liberar as corridas. Ao
// contrário da Apple, o Android conta se ele negou.
export const askHealthAccess = async (): Promise<IHealthAccess> => {
	if (!(await ensureReady())) {
		await Linking.openURL(STORE_URL).catch(() => undefined);
		return "missing";
	}
	const granted = await requestPermission(READ);
	const canReadRuns = granted.some(
		(p) => p.accessType === "read" && p.recordType === "ExerciseSession",
	);
	return canReadRuns ? "granted" : "denied";
};

const rangeOf = (s: ISession): IRange => ({
	operator: "between",
	startTime: s.startTime,
	endTime: s.endTime,
});

// Só o que veio do mesmo app que gravou a corrida (sem somar o celular junto)
const originOf = (s: ISession): string[] | undefined =>
	s.metadata?.dataOrigin ? [s.metadata.dataOrigin] : undefined;

const distanceOf = async (s: ISession): Promise<IHealthWorkout["distance"]> => {
	try {
		const total = await aggregateRecord({
			recordType: "Distance",
			timeRangeFilter: rangeOf(s),
			dataOriginFilter: originOf(s),
		});
		// Sem medição o campo pode nem vir (o tipo da biblioteca diz que sempre vem)
		const meters = (total as { DISTANCE?: { inMeters?: number } }).DISTANCE?.inMeters ?? 0;
		return meters > 0 ? { quantity: meters, unit: "m" } : null;
	} catch {
		return null;
	}
};

const avgHrOf = async (s: ISession): Promise<number | null> => {
	try {
		const hr = await aggregateRecord({
			recordType: "HeartRate",
			timeRangeFilter: rangeOf(s),
			dataOriginFilter: originOf(s),
		});
		return hr.MEASUREMENTS_COUNT > 0 ? hr.BPM_AVG : null;
	} catch {
		return null;
	}
};

// Tempo em movimento (sem as pausas), como nas corridas do app
const secondsOf = async (s: ISession): Promise<number> => {
	const wall = (new Date(s.endTime).getTime() - new Date(s.startTime).getTime()) / 1000;
	try {
		const total = await aggregateRecord({
			recordType: "ExerciseSession",
			timeRangeFilter: rangeOf(s),
			dataOriginFilter: originOf(s),
		});
		const moving =
			(total as { EXERCISE_DURATION_TOTAL?: { inSeconds?: number } }).EXERCISE_DURATION_TOTAL
				?.inSeconds ?? 0;
		return moving > 0 && moving <= wall ? moving : wall;
	} catch {
		return wall;
	}
};

// O percurso vem junto quando o atleta liberou "todos os percursos". Senão o
// Android pede corrida por corrida: só quando ele mesmo tocou para buscar.
const routeOf = async (s: ISession, canAsk: boolean): Promise<IHealthWorkout["route"]> => {
	const route = s.exerciseRoute;
	if (route?.type === "DATA") return route.route;
	const id = s.metadata?.id;
	if (route?.type !== "CONSENT_REQUIRED" || !canAsk || !id) return [];
	return requestExerciseRoute(id).catch(() => []);
};

const toPlain = async (s: ISession, canAsk: boolean): Promise<IHealthWorkout> => ({
	uuid: s.metadata?.id ?? `${s.metadata?.dataOrigin ?? "hc"}:${s.startTime}`,
	startDate: new Date(s.startTime),
	endDate: new Date(s.endTime),
	durationSeconds: await secondsOf(s),
	distance: await distanceOf(s),
	avgHr: await avgHrOf(s),
	sourceName: healthAppName(s.metadata?.dataOrigin, s.metadata?.device),
	route: await routeOf(s, canAsk),
	isIndoor: s.exerciseType === ExerciseType.RUNNING_TREADMILL,
});

// Corridas (e só corridas) salvas no Health Connect a partir de `since`
export const fetchRunningWorkouts = async (
	since: Date,
	canAsk = false,
): Promise<IHealthWorkout[]> => {
	if (!(await ensureReady())) return [];
	const { records } = await readRecords("ExerciseSession", {
		timeRangeFilter: { operator: "after", startTime: since.toISOString() },
		ascendingOrder: true,
		pageSize: MAX_WORKOUTS,
	});
	const plain: IHealthWorkout[] = [];
	for (const s of records) {
		if (RUNS.includes(s.exerciseType)) plain.push(await toPlain(s, canAsk));
	}
	return plain;
};
