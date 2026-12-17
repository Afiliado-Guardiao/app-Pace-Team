import {
	isHealthDataAvailable,
	queryWorkoutSamples,
	requestAuthorization,
	WorkoutActivityType,
	WorkoutProxyTyped,
	WorkoutRouteTypeIdentifier,
	WorkoutTypeIdentifier,
} from "@kingstinct/react-native-healthkit";

import { IHealthAccess, IHealthWorkout } from "./types";

const HEART_RATE = "HKQuantityTypeIdentifierHeartRate";
const DISTANCE = "HKQuantityTypeIdentifierDistanceWalkingRunning";
// Só leitura: o PACE TEAM não escreve nada no app Saúde
const READ = [WorkoutTypeIdentifier, WorkoutRouteTypeIdentifier, HEART_RATE, DISTANCE] as const;

const SECONDS: Record<string, number> = { s: 1, ms: 0.001, min: 60, hr: 3600, h: 3600 };

// Busca até este tanto de treinos por vez (dá e sobra para alguns dias)
const MAX_WORKOUTS = 60;

export const isHealthAvailable = (): boolean => {
	try {
		return isHealthDataAvailable();
	} catch {
		return false;
	}
};

// Abre a tela da Apple para o corredor liberar as corridas. A Apple não conta
// se ele negou (privacidade): o app só percebe que não vem nenhuma corrida.
export const askHealthAccess = async (): Promise<IHealthAccess> => {
	if (!isHealthAvailable()) return "missing";
	// A Apple não conta se negou: segue como liberado (a tela mostra onde conferir)
	await requestAuthorization({ toRead: READ }).catch(() => false);
	return "granted";
};

const avgHrOf = async (w: WorkoutProxyTyped): Promise<number | null> => {
	try {
		const stat = await w.getStatistic(HEART_RATE, "count/min");
		return stat?.averageQuantity?.quantity ?? null;
	} catch {
		return null;
	}
};

// Distância do treino; sem ela (alguns relógios e o iOS mais novo só gravam a
// soma das medições), a soma da distância de corrida durante o treino
const distanceOf = async (w: WorkoutProxyTyped): Promise<IHealthWorkout["distance"]> => {
	if (w.totalDistance && w.totalDistance.quantity > 0) {
		return { quantity: w.totalDistance.quantity, unit: w.totalDistance.unit };
	}
	try {
		const sum = (await w.getStatistic(DISTANCE, "m"))?.sumQuantity;
		return sum && sum.quantity > 0 ? { quantity: sum.quantity, unit: sum.unit } : null;
	} catch {
		return null;
	}
};

const routeOf = async (w: WorkoutProxyTyped): Promise<IHealthWorkout["route"]> => {
	try {
		const routes = await w.getWorkoutRoutes();
		return routes.flatMap((r) => r.locations);
	} catch {
		return [];
	}
};

// O app Saúde marca treino indoor (esteira) com HKIndoorWorkout
const isIndoorOf = (w: WorkoutProxyTyped): boolean => {
	try {
		const meta = w.metadata as Record<string, unknown> | undefined;
		const flag = meta?.HKIndoorWorkout;
		return flag === true || flag === 1 || flag === "1";
	} catch {
		return false;
	}
};

const toPlain = async (w: WorkoutProxyTyped): Promise<IHealthWorkout> => ({
	uuid: w.uuid,
	startDate: w.startDate,
	endDate: w.endDate,
	// Tempo em movimento (sem as pausas), como nas corridas do app
	durationSeconds:
		w.duration.quantity * (SECONDS[w.duration.unit] ?? 1) ||
		(w.endDate.getTime() - w.startDate.getTime()) / 1000,
	distance: await distanceOf(w),
	avgHr: await avgHrOf(w),
	sourceName: w.sourceRevision.source.name || null,
	route: await routeOf(w),
	isIndoor: isIndoorOf(w),
});

// Corridas (e só corridas) salvas no app Saúde a partir de `since`
// `_canAsk`: só o Android usa (pede o percurso de cada corrida ao atleta)
export const fetchRunningWorkouts = async (
	since: Date,
	_canAsk = false,
): Promise<IHealthWorkout[]> => {
	if (!isHealthAvailable()) return [];
	const workouts = await queryWorkoutSamples({
		limit: MAX_WORKOUTS,
		ascending: true,
		filter: {
			workoutActivityType: WorkoutActivityType.running,
			date: { startDate: since },
		},
	});
	const plain: IHealthWorkout[] = [];
	for (const w of workouts) plain.push(await toPlain(w));
	return plain;
};
