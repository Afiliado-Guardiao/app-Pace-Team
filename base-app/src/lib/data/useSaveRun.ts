import { useMutation, useQueryClient } from "@tanstack/react-query";

import { IRunResult, useRunReviewStore, useRunStore } from "@/lib/run";
import { ISavedRun, ISaveRunPayload, pushTeamRun, saveRun } from "@/lib/supabase";
import { IS_PREVIEW } from "@/constants/preview";

import { DATA_KEYS } from "./keys";

// Corrida terminada no aparelho → dados para salvar no banco
export const runPayload = (result: IRunResult): ISaveRunPayload => ({
	mode: result.mode,
	seconds: result.seconds,
	km: result.km,
	finishedAt: result.finishedAt,
	route: result.points.map((p) => [p.lat, p.lng] as const),
	// Esteira: o servidor confere a distância com a estimativa pelos passos
	...(result.place === "treadmill"
		? { place: "treadmill" as const, estimatedKm: result.estimatedKm ?? 0 }
		: {}),
});

const previewSave = (payload: ISaveRunPayload): Promise<ISavedRun> =>
	Promise.resolve({
		id: `preview-${String(payload.finishedAt)}`,
		startedAt: new Date(payload.finishedAt - payload.seconds * 1000).toISOString(),
		seconds: payload.seconds,
		km: payload.km,
		status: "pending",
		points: Math.floor(Math.min(payload.km, 20) * 8),
		route: payload.route.map(([lat, lng]) => [lat, lng]),
	});

// Salva a corrida; o banco valida e pontua. Guarda o resultado na última
// corrida (resumo) e recarrega números, equipe e ranking.
export const useSaveRun = () => {
	const client = useQueryClient();

	return useMutation({
		mutationFn: (payload: ISaveRunPayload) =>
			IS_PREVIEW ? previewSave(payload) : saveRun(payload),
		onSuccess: (saved, payload) => {
			useRunStore
				.getState()
				.setLastSaved({ id: saved.id, status: saved.status, points: saved.points });
			// Corrida do app já passou pelo resumo: não abre o aviso do Buddy
			useRunReviewStore.getState().markReviewed(saved.id);
			// Corrida em grupo: os colegas recebem "fulano concluiu uma corrida"
			// (validada ou não; o servidor descarta toque sem querer e repetição)
			if (!IS_PREVIEW && payload.mode === "team") pushTeamRun(saved.id).catch(() => undefined);
			void client.invalidateQueries({ queryKey: DATA_KEYS.myStats });
			void client.invalidateQueries({ queryKey: DATA_KEYS.myRuns });
			void client.invalidateQueries({ queryKey: DATA_KEYS.myTeam });
			void client.invalidateQueries({ queryKey: DATA_KEYS.rankingAll });
			void client.invalidateQueries({ queryKey: DATA_KEYS.teamLiveAll });
			void client.invalidateQueries({ queryKey: DATA_KEYS.notifications });
			void client.invalidateQueries({ queryKey: DATA_KEYS.challenges });
			// Conquistas da equipe (o card "Nova conquista!" aparece se liberar)
			void client.invalidateQueries({ queryKey: ["pace", "team-achievements"] });
		},
	});
};
