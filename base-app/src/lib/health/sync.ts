import { importWatchRun } from "@/lib/supabase";

import { syncStart, toWatchRun } from "./convert";
import { fetchRunningWorkouts } from "./native";
import { useWatchStore } from "./store";
import { IWatchRun } from "./types";

let running: Promise<number> | null = null;

// O servidor recusou esta corrida de vez (ex.: velha demais): pula ela e segue
const isRejected = (error: unknown): boolean =>
	error instanceof Object &&
	"message" in error &&
	String((error as { message: unknown }).message).includes("watch_run_rejected");

// true = entrou; false = já estava lá ou foi recusada. Erro de internet sobe
// (a busca para e tenta de novo na próxima abertura, sem perder nada).
const importOne = async (run: IWatchRun): Promise<boolean> => {
	try {
		return Boolean(await importWatchRun(run));
	} catch (error) {
		if (isRejected(error)) return false;
		throw error;
	}
};

const importAll = async (canAsk: boolean): Promise<number> => {
	const { connectedAt, lastSyncAt, markSynced } = useWatchStore.getState();
	if (connectedAt === null) return 0;
	const startedSync = Date.now();
	const workouts = await fetchRunningWorkouts(syncStart(connectedAt, lastSyncAt), canAsk);
	let imported = 0;
	// Uma por vez: o banco recusa a repetida (mesmo código ou mesmo horário)
	for (const workout of workouts) {
		const run = toWatchRun(workout);
		if (run && (await importOne(run))) imported += 1;
	}
	markSynced(startedSync, imported);
	return imported;
};

// Busca as corridas novas do relógio e manda para o PACE TEAM. Devolve
// quantas entraram. Duas chamadas juntas esperam a mesma busca. `canAsk`:
// o atleta tocou para buscar (no Android, pode pedir o percurso da corrida).
export const syncWatchRuns = (canAsk = false): Promise<number> => {
	running ??= importAll(canAsk).finally(() => {
		running = null;
	});
	return running;
};
