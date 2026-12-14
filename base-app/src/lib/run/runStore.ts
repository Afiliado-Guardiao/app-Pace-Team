import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import { distanceMeters, GPS_FILTER, IRunPoint, isValidStep } from "./geo";
import { smoothPoint } from "./smooth";

export type IRunStatus = "idle" | "running" | "paused";
export type IRunMode = "free" | "dist" | "time" | "team";
// Rua (GPS) ou esteira (sem GPS: passos do iPhone + distância do painel)
export type IRunPlace = "street" | "treadmill";

export interface IRunGoal {
	km: number;
	min: number;
	// segundos por km
	pace: number;
}

// Resultado do servidor depois de salvar (validação e pontos)
export interface IRunSaved {
	id: string;
	status: "pending" | "valid" | "invalid";
	points: number;
}

export interface IRunResult {
	seconds: number;
	km: number;
	points: IRunPoint[];
	mode: IRunMode;
	finishedAt: number;
	// null até o banco confirmar o salvamento
	saved?: IRunSaved | null;
	// Esteira: a estimativa pelos passos (km) e a foto do painel
	place?: IRunPlace;
	estimatedKm?: number;
	proofUri?: string | null;
}

// Fim da esteira: a distância do painel, a estimativa e a foto
export interface ITreadmillFinish {
	km: number;
	estimatedKm: number;
	proofUri: string | null;
}

interface IRunState {
	status: IRunStatus;
	mode: IRunMode;
	place: IRunPlace;
	goal: IRunGoal;
	points: IRunPoint[];
	meters: number;
	// Esteira: passos dos trechos já terminados (o trecho atual é lido ao vivo)
	steps: number;
	// Tempo acumulado antes do trecho atual (ms) e início do trecho atual
	elapsedBefore: number;
	segmentStart: number | null;
	lastResult: IRunResult | null;
	setMode: (mode: IRunMode) => void;
	setPlace: (place: IRunPlace) => void;
	setGoal: (goal: IRunGoal) => void;
	start: () => void;
	pause: () => void;
	resume: () => void;
	addSteps: (steps: number) => void;
	finish: (treadmill?: ITreadmillFinish) => IRunResult;
	reset: () => void;
	addLocations: (points: IRunPoint[]) => void;
	setLastSaved: (saved: IRunSaved) => void;
}

export const DEFAULT_GOAL: IRunGoal = { km: 5, min: 30, pace: 360 };

// Tempo de corrida em segundos (conta só enquanto está correndo)
export const elapsedSeconds = (
	state: Pick<IRunState, "elapsedBefore" | "segmentStart">,
	now = Date.now(),
): number => (state.elapsedBefore + (state.segmentStart ? now - state.segmentStart : 0)) / 1000;

// Estado da corrida em andamento. Fica salvo no aparelho: se o app for
// fechado no meio da corrida, ela continua de onde estava ao reabrir.
export const useRunStore = create<IRunState>()(
	persist(
		(set, get) => ({
			status: "idle",
			mode: "free",
			place: "street",
			goal: DEFAULT_GOAL,
			points: [],
			meters: 0,
			steps: 0,
			elapsedBefore: 0,
			segmentStart: null,
			lastResult: null,
			setLastSaved: (saved) => {
				const last = get().lastResult;
				if (last) set({ lastResult: { ...last, saved } });
			},
			setMode: (mode) => {
				set({ mode });
			},
			setPlace: (place) => {
				// Na esteira não dá para correr junto (sem posição no mapa)
				set((s) => ({ place, mode: place === "treadmill" && s.mode === "team" ? "free" : s.mode }));
			},
			addSteps: (steps) => {
				set((s) => ({ steps: s.steps + Math.max(0, Math.round(steps)) }));
			},
			setGoal: (goal) => {
				set({ goal });
			},
			start: () => {
				set({
					status: "running",
					points: [],
					meters: 0,
					steps: 0,
					elapsedBefore: 0,
					segmentStart: Date.now(),
				});
			},
			pause: () => {
				const s = get();
				if (s.status !== "running") return;
				set({ status: "paused", elapsedBefore: elapsedSeconds(s) * 1000, segmentStart: null });
			},
			resume: () => {
				if (get().status !== "paused") return;
				set({ status: "running", segmentStart: Date.now() });
			},
			finish: (treadmill) => {
				const s = get();
				const result: IRunResult = {
					seconds: elapsedSeconds(s),
					km: treadmill ? treadmill.km : s.meters / 1000,
					points: treadmill ? [] : s.points,
					mode: s.mode,
					finishedAt: Date.now(),
					place: treadmill ? "treadmill" : "street",
					...(treadmill
						? { estimatedKm: treadmill.estimatedKm, proofUri: treadmill.proofUri }
						: {}),
				};
				// A próxima corrida abre do zero: na rua, em Livre (mapa e todas as opções)
				set({
					status: "idle",
					segmentStart: null,
					elapsedBefore: 0,
					lastResult: result,
					place: "street",
					mode: "free",
				});
				return result;
			},
			reset: () => {
				set({
					status: "idle",
					points: [],
					meters: 0,
					steps: 0,
					elapsedBefore: 0,
					segmentStart: null,
				});
			},
			addLocations: (incoming) => {
				const s = get();
				if (s.status !== "running" || incoming.length === 0) return;
				const points = [...s.points];
				let meters = s.meters;
				for (const raw of incoming) {
					const last = points.at(-1);
					if ((raw.accuracy ?? 0) > GPS_FILTER.maxAccuracy) continue;
					if (!last || last.t < (s.segmentStart ?? 0)) {
						points.push({ ...smoothPoint(undefined, raw), resume: points.length > 0 });
						continue;
					}
					// Sem zigue-zague: o ponto é suavizado antes do filtro
					const point = smoothPoint(last, raw);
					if (!isValidStep(last, point)) continue;
					meters += distanceMeters(last, point);
					points.push(point);
				}
				set({ points, meters });
			},
		}),
		{
			name: "@pace-team:run",
			storage: createJSONStorage(() => AsyncStorage),
			partialize: (s) => ({
				status: s.status,
				// Sem corrida em andamento, o app reabre a Corrida do zero (Livre, na
				// rua); só uma corrida em andamento guarda o jeito escolhido
				mode: s.status === "idle" ? "free" : s.mode,
				place: s.status === "idle" ? "street" : s.place,
				goal: s.goal,
				points: s.points,
				meters: s.meters,
				steps: s.steps,
				elapsedBefore: s.elapsedBefore,
				segmentStart: s.segmentStart,
				lastResult: s.lastResult,
			}),
		},
	),
);
