import { useCallback, useEffect, useState } from "react";

import { useFocusEffect, useRouter } from "expo-router";

import { IFloatingToastData, useFloatingToast } from "@/components/pace";
import {
	IRunGoal,
	IRunMode,
	IRunPlace,
	requestRunPermission,
	startGpsWatch,
	startTracking,
	useGpsStore,
	useRunStore,
} from "@/lib/run";
import { notifyTeamRunStart, pingTeamOnline } from "@/lib/supabase";
import { IS_PREVIEW } from "@/constants/preview";
import { ROUTES } from "@/constants/routes";

import { RUN_TOASTS } from "../constants";

import { useBuddyAutoStart } from "./useBuddyAutoStart";

export type IGpsState = "searching" | "ready" | "denied";

interface IUseRunSetupReturn {
	gps: IGpsState;
	accuracy: number;
	position: readonly [number, number] | null;
	mode: IRunMode;
	isTreadmill: boolean;
	goal: IRunGoal;
	toast: IFloatingToastData | null;
	setMode: (mode: IRunMode) => void;
	setPlace: (place: IRunPlace) => void;
	// Esteira liga e desliga no mesmo botão (tocar de novo volta para a rua)
	toggleTreadmill: () => void;
	setGoal: (goal: IRunGoal) => void;
	handleStart: () => void;
	openMap: () => void;
}

// Preparar corrida: pede a localização, mostra a precisão do GPS e inicia.
export const useRunSetup = (): IUseRunSetupReturn => {
	const router = useRouter();
	const { toast, showToast } = useFloatingToast();
	const status = useRunStore((s) => s.status);
	const mode = useRunStore((s) => s.mode);
	const goal = useRunStore((s) => s.goal);
	const setMode = useRunStore((s) => s.setMode);
	const place = useRunStore((s) => s.place);
	const setPlace = useRunStore((s) => s.setPlace);
	const isTreadmill = place === "treadmill";
	const setGoal = useRunStore((s) => s.setGoal);
	const start = useRunStore((s) => s.start);
	const fix = useGpsStore((s) => s.fix);
	const [isDenied, setIsDenied] = useState(false);
	// O GPS fica ligado desde a abertura do app (useGpsWarmup): com uma
	// posição já conhecida, o INICIAR libera na hora
	const gps: IGpsState = isDenied ? "denied" : fix ? "ready" : "searching";

	// Corrida em andamento (app reaberto no meio): volta direto para ela
	useFocusEffect(
		useCallback(() => {
			if (status === "idle") return;
			router.push(place === "treadmill" ? ROUTES.RUN_TREADMILL : ROUTES.RUN_LIVE);
		}, [status, router, place]),
	);

	// Corrida sempre abre na rua (mapa e todas as opções): a esteira só vale
	// enquanto o atleta está nesta tela e escolheu "Esteira"
	useFocusEffect(
		useCallback(
			() => () => {
				if (useRunStore.getState().status === "idle") setPlace("street");
			},
			[setPlace],
		),
	);

	useEffect(() => {
		let active = true;
		const locate = async (): Promise<void> => {
			const permission = await requestRunPermission();
			if (!active) return;
			setIsDenied(permission === "denied");
			if (permission === "granted") await startGpsWatch();
		};
		locate().catch(() => {
			if (active) setIsDenied(true);
		});
		return () => {
			active = false;
		};
	}, []);

	const handleStart = useCallback(() => {
		// Esteira: sem GPS, começa na hora
		if (isTreadmill) {
			start();
			router.push(ROUTES.RUN_TREADMILL);
			return;
		}
		if (gps === "denied") {
			showToast(RUN_TOASTS.denied);
			return;
		}
		if (gps !== "ready") return;
		start();
		startTracking()
			.then(() => {
				router.push(ROUTES.RUN_LIVE);
				// Correndo com a equipe: os colegas recebem "fulano está online" e
				// "sua equipe está correndo, só falta você!"
				if (mode === "team" && !IS_PREVIEW) {
					pingTeamOnline(true).catch(() => undefined);
					notifyTeamRunStart().catch(() => undefined);
				}
			})
			.catch(() => {
				useRunStore.getState().reset();
				showToast(RUN_TOASTS.error);
			});
	}, [gps, start, router, showToast, mode, isTreadmill]);
	// O Buddy vivo apertou o INICIAR por você
	useBuddyAutoStart(gps, handleStart);

	return {
		gps,
		accuracy: fix?.accuracy ?? 0,
		position: fix ? ([fix.lat, fix.lng] as const) : null,
		mode,
		isTreadmill,
		goal,
		toast,
		setMode: (next) => {
			setPlace("street");
			setMode(next);
		},
		setPlace,
		toggleTreadmill: () => {
			setPlace(isTreadmill ? "street" : "treadmill");
		},
		setGoal,
		handleStart,
		openMap: () => {
			router.push(ROUTES.MAP);
		},
	};
};
