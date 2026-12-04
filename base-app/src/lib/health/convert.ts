import { IHealthWorkout, IWatchRun } from "./types";

// Metros por unidade de distância. A biblioteca do app Saúde escreve a
// distância do treino como "meters" (e as estatísticas como "m"): os dois
// jeitos valem, senão toda corrida do relógio ficava com 0 km e era descartada.
const METERS: Record<string, number> = {
	m: 1,
	meter: 1,
	meters: 1,
	km: 1000,
	kilometer: 1000,
	kilometers: 1000,
	mi: 1609.344,
	mile: 1609.344,
	miles: 1609.344,
	ft: 0.3048,
	foot: 0.3048,
	feet: 0.3048,
	yd: 0.9144,
	yard: 0.9144,
	yards: 0.9144,
	cm: 0.01,
};

// Percurso guardado com no máximo ~400 pontos (o mesmo das corridas do app)
const MAX_ROUTE_POINTS = 400;
const NAME_MAX = 60;

const toKm = (d: IHealthWorkout["distance"]): number => {
	if (!d) return 0;
	const unit = d.unit.trim().toLowerCase();
	const factor = unit in METERS ? METERS[unit] : 0;
	return (d.quantity * factor) / 1000;
};

const toRoute = (points: IHealthWorkout["route"]): [number, number][] => {
	const step = Math.max(1, Math.ceil(points.length / MAX_ROUTE_POINTS));
	return points
		.filter((_, i) => i % step === 0 || i === points.length - 1)
		.map((p) => [p.latitude, p.longitude]);
};

const cleanHr = (hr: number | null): number | null =>
	hr !== null && hr >= 30 && hr <= 250 ? Math.round(hr) : null;

// Treino do app Saúde → corrida do PACE TEAM. Sem distância não é corrida
// que conte (ex.: esteira sem medição): fica de fora.
export const toWatchRun = (w: IHealthWorkout): IWatchRun | null => {
	const km = toKm(w.distance);
	if (km <= 0 || w.durationSeconds <= 0) return null;
	return {
		externalId: w.uuid,
		startedAt: w.startDate.getTime(),
		finishedAt: w.endDate.getTime(),
		seconds: Math.round(w.durationSeconds),
		km,
		route: toRoute(w.route),
		avgHr: cleanHr(w.avgHr),
		deviceName: w.sourceName ? w.sourceName.slice(0, NAME_MAX) : null,
		place: w.isIndoor ? "treadmill" : "street",
	};
};

// A partir de quando buscar: do dia em que conectou (corridas antigas não
// entram) ou um pouco antes da última busca (o relógio às vezes manda atrasado).
// Nunca antes de 14 dias atrás: o servidor recusa corrida mais velha que isso.
const RESYNC_MS = 2 * 24 * 60 * 60 * 1000;
export const MAX_AGE_MS = 14 * 24 * 60 * 60 * 1000;

export const syncStart = (
	connectedAt: number,
	lastSyncAt: number | null,
	now = Date.now(),
): Date => {
	const day = new Date(connectedAt);
	day.setHours(0, 0, 0, 0);
	const from = lastSyncAt ? Math.max(day.getTime(), lastSyncAt - RESYNC_MS) : day.getTime();
	// Margem de 1 h para a corrida chegar ao servidor ainda dentro do prazo
	return new Date(Math.max(from, now - MAX_AGE_MS + 60 * 60 * 1000));
};
