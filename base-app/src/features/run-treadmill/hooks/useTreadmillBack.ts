import { useCallback } from "react";
import { BackHandler } from "react-native";

import { useFocusEffect } from "expo-router";

import { useLeaveTreadmill } from "./useLeaveTreadmill";
import { ITreadmillPhase } from "./useRunTreadmill";

interface ITreadmillBackInput {
	phase: ITreadmillPhase;
	seconds: number;
	backToRun: () => void;
}

// Voltar da esteira: correndo, sai da esteira; na conferência, volta para a
// corrida. O botão "voltar" do Android faz o mesmo que a seta do topo.
export const useTreadmillBack = ({ phase, seconds, backToRun }: ITreadmillBackInput): (() => void) => {
	const leave = useLeaveTreadmill(seconds);
	const handleBack = phase === "live" ? leave : backToRun;

	useFocusEffect(
		useCallback(() => {
			const sub = BackHandler.addEventListener("hardwareBackPress", () => {
				handleBack();
				return true;
			});
			return () => {
				sub.remove();
			};
		}, [handleBack]),
	);

	return handleBack;
};
