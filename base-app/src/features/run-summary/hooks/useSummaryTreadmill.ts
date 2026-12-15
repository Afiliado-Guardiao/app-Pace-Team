import { useCallback, useEffect, useMemo, useState } from "react";
import { useWindowDimensions } from "react-native";

import * as Haptics from "expo-haptics";
import { useLocalSearchParams } from "expo-router";

import { SEAL_STAMP_LANDS_MS } from "@/components/shared/TreadmillCard";
import { ITreadmillDisplay, TREADMILL_VB } from "@/components/shared/TreadmillScene";
import { useMyRuns } from "@/lib/data";
import { formatDuration, formatKm, formatPace } from "@/lib/pace";
import { useRunStore } from "@/lib/run";

import { RUN_SUMMARY_TREADMILL as C } from "../constants";

export interface ITreadmillProofPopup {
	isOpen: boolean;
	isProven: boolean;
	title: string;
	body: string;
	close: () => void;
}

interface IUseSummaryTreadmillReturn {
	// null = corrida na rua (mostra o mapa)
	treadmill: { isProven: boolean } | null;
	display: ITreadmillDisplay;
	// Desenho no topo do resumo/detalhe e no pop-up
	hero: { width: number; height: number };
	popupWidth: number;
	popup: ITreadmillProofPopup;
}

const HERO_WIDTH = 150;
const POPUP_MAX = 230;
const POPUP_SHARE = 0.56;
const heightOf = (width: number): number => (width * TREADMILL_VB.height) / TREADMILL_VB.width;

// O pop-up do selo abre uma vez por corrida (voltar do Compartilhar não reabre)
const shownFor = new Set<number>();

// Corrida na esteira no resumo e no detalhe: o desenho dos pés na esteira no
// lugar do mapa e, logo que termina, o pop-up com o selo carimbando a imagem.
export const useSummaryTreadmill = (
	isDetail: boolean,
	run: { seconds: number; km: number },
): IUseSummaryTreadmillReturn => {
	const params = useLocalSearchParams<{ id?: string; teamRun?: string }>();
	const lastResult = useRunStore((s) => s.lastResult);
	const { saved } = useMyRuns();
	const { width } = useWindowDimensions();
	const own = params.id ? saved.find((r) => r.id === params.id) : undefined;
	// Sem ?id= é a corrida que acabou de terminar (ainda sem o histórico)
	const isJustRun = !params.id && !params.teamRun;
	// "Ver detalhes" logo depois de salvar: a mesma corrida, ainda fora da lista
	const isSameRun = params.id !== undefined && lastResult?.saved?.id === params.id;
	const justPlace = { place: lastResult?.place, proof: Boolean(lastResult?.proofUri) };
	const placeOf = own ?? (isJustRun || isSameRun ? justPlace : null);
	const isTreadmill = placeOf?.place === "treadmill";
	const isProven = isTreadmill && placeOf.proof === true;
	const finishedAt = lastResult?.finishedAt ?? 0;
	const [isOpen, setIsOpen] = useState(
		() => !isDetail && isJustRun && isTreadmill && !shownFor.has(finishedAt),
	);

	useEffect(() => {
		if (!isOpen) return undefined;
		shownFor.add(finishedAt);
		if (!isProven) return undefined;
		// Vibra junto com o carimbo do selo
		const timer = setTimeout(() => {
			void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(
				() => undefined,
			);
		}, SEAL_STAMP_LANDS_MS);
		return () => {
			clearTimeout(timer);
		};
	}, [isOpen, isProven, finishedAt]);

	const close = useCallback(() => {
		setIsOpen(false);
	}, []);

	const display = useMemo(
		(): ITreadmillDisplay => ({
			caption: C.time,
			main: formatDuration(run.seconds),
			cells: [
				{ label: C.pace, value: formatPace(run.km > 0 ? run.seconds / run.km : 0) },
				{ label: "KM", value: formatKm(run.km, 2) },
			],
		}),
		[run.seconds, run.km],
	);

	return {
		treadmill: isTreadmill ? { isProven } : null,
		display,
		hero: { width: HERO_WIDTH, height: heightOf(HERO_WIDTH) },
		popupWidth: Math.min(POPUP_MAX, width * POPUP_SHARE),
		popup: {
			isOpen,
			isProven,
			title: isProven ? C.provenTitle : C.title,
			body: isProven ? C.provenBody : C.body,
			close,
		},
	};
};
