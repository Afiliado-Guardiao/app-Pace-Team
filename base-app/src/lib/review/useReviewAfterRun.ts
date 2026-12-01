import { useEffect, useRef } from "react";

import * as StoreReview from "expo-store-review";

import AsyncStorage from "@react-native-async-storage/async-storage";

import { useMyRuns } from "@/lib/data";
import { useRunStore } from "@/lib/run";
import { IS_PREVIEW } from "@/constants/preview";

import { REVIEW_RULES, shouldAskReview } from "./rules";

const ASKED_KEY = "pace-review-asked-at";

const readAskedAt = async (): Promise<number | null> => {
	const raw = await AsyncStorage.getItem(ASKED_KEY).catch(() => null);
	const at = raw ? Number(raw) : NaN;
	return Number.isFinite(at) ? at : null;
};

// Resumo da corrida que acabou de terminar: se for uma corrida boa, abre a
// janelinha de avaliação da Apple (estrelas sem sair do app). Só uma vez por
// corrida e respeitando o intervalo entre os pedidos.
export const useReviewAfterRun = (isActive: boolean): void => {
	const lastResult = useRunStore((s) => s.lastResult);
	const { saved } = useMyRuns();
	const handled = useRef<number | null>(null);
	const finishedAt = lastResult?.finishedAt ?? null;
	const km = lastResult?.km ?? 0;
	const status = lastResult?.saved?.status ?? "pending";
	const totalRuns = saved.length;

	useEffect(() => {
		if (!isActive || IS_PREVIEW || finishedAt === null || handled.current === finishedAt) return;
		handled.current = finishedAt;
		let cancelled = false;
		const timer = setTimeout(() => {
			void (async () => {
				const lastAskedAt = await readAskedAt();
				const moment = { km, status, totalRuns, lastAskedAt, now: Date.now() };
				if (cancelled || !shouldAskReview(moment)) return;
				if (!(await StoreReview.hasAction().catch(() => false))) return;
				await AsyncStorage.setItem(ASKED_KEY, String(Date.now())).catch(() => undefined);
				await StoreReview.requestReview().catch(() => undefined);
			})();
		}, REVIEW_RULES.delayMs);
		return () => {
			cancelled = true;
			clearTimeout(timer);
		};
	}, [isActive, finishedAt, km, status, totalRuns]);
};
