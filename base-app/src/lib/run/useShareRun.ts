import { useState } from "react";

import { elapsedSeconds, IRunResult, useRunStore } from "./runStore";

// Corrida que vai para Compartilhar e Postar. Abertos pelos botões da corrida
// pausada, é a corrida em andamento (como está agora); depois de terminar, é
// a última corrida. Antes usava sempre a última terminada e, no meio da
// corrida, aparecia zero (ou a corrida anterior).
export const useShareRun = (): IRunResult | null => {
	const lastResult = useRunStore((s) => s.lastResult);
	const [live] = useState<IRunResult | null>(() => {
		const s = useRunStore.getState();
		if (s.status === "idle") return null;
		return {
			seconds: elapsedSeconds(s),
			km: s.meters / 1000,
			points: s.points,
			mode: s.mode,
			finishedAt: Date.now(),
			place: s.place,
		};
	});
	return live ?? lastResult;
};
