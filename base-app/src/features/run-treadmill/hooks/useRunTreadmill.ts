import { useCallback, useEffect, useState } from "react";

import { useRouter } from "expo-router";

import { askMotionAccess, elapsedSeconds, stepsBetween, stepsToKm, useRunStore } from "@/lib/run";
import { ROUTES } from "@/constants/routes";

const TICK_MS = 1000;
// Os passos do trecho atual são lidos de novo a cada 3 s
const STEPS_MS = 3000;

export type ITreadmillPhase = "live" | "confirm";

interface IUseRunTreadmillReturn {
	phase: ITreadmillPhase;
	isPaused: boolean;
	seconds: number;
	steps: number;
	estimatedKm: number;
	// null = ainda perguntando; false = sem acesso aos passos
	hasMotion: boolean | null;
	pause: () => void;
	resume: () => void;
	openFinish: () => void;
	backToRun: () => void;
}

// Fecha o trecho que está correndo: soma os passos dele e pausa
const closeSegment = async (): Promise<void> => {
	const s = useRunStore.getState();
	if (s.status !== "running" || s.segmentStart === null) return;
	const steps = await stepsBetween(s.segmentStart, Date.now());
	useRunStore.getState().addSteps(steps);
	useRunStore.getState().pause();
};

// Corrida na esteira: cronômetro e os passos do iPhone (sem GPS). A distância
// é estimada pelos passos e confirmada com o painel no fim.
export const useRunTreadmill = (): IUseRunTreadmillReturn => {
	const router = useRouter();
	const status = useRunStore((s) => s.status);
	const elapsedBefore = useRunStore((s) => s.elapsedBefore);
	const segmentStart = useRunStore((s) => s.segmentStart);
	const savedSteps = useRunStore((s) => s.steps);
	const [now, setNow] = useState(Date.now());
	const [liveSteps, setLiveSteps] = useState(0);
	const [hasMotion, setHasMotion] = useState<boolean | null>(null);
	const [phase, setPhase] = useState<ITreadmillPhase>("live");

	useEffect(() => {
		void askMotionAccess().then(setHasMotion);
		const id = setInterval(() => {
			setNow(Date.now());
		}, TICK_MS);
		return () => {
			clearInterval(id);
		};
	}, []);

	// Trecho atual: passos desde que começou (ou voltou da pausa)
	useEffect(() => {
		if (status !== "running" || segmentStart === null) {
			setLiveSteps(0);
			return;
		}
		const read = (): void => {
			void stepsBetween(segmentStart, Date.now()).then(setLiveSteps);
		};
		read();
		const id = setInterval(read, STEPS_MS);
		return () => {
			clearInterval(id);
		};
	}, [status, segmentStart]);

	// Corrida já terminada (ou nunca começou): volta para a tela Correr
	useEffect(() => {
		if (status === "idle" && phase === "live") router.replace(ROUTES.RUN);
	}, [status, phase, router]);

	const steps = savedSteps + liveSteps;

	const openFinish = useCallback(() => {
		void closeSegment().then(() => {
			setPhase("confirm");
		});
	}, []);

	return {
		phase,
		isPaused: status === "paused",
		seconds: elapsedSeconds({ elapsedBefore, segmentStart }, now),
		steps,
		estimatedKm: stepsToKm(steps),
		hasMotion,
		pause: () => {
			void closeSegment();
		},
		resume: () => {
			useRunStore.getState().resume();
		},
		openFinish,
		backToRun: () => {
			setPhase("live");
		},
	};
};
