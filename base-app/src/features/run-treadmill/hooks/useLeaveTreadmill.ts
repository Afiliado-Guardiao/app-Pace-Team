import { useCallback } from "react";
import { Alert, Platform } from "react-native";

import { useRunStore } from "@/lib/run";

import { TREADMILL_COPY as C } from "../constants";

// Até aqui conta como toque sem querer: sai direto, sem perguntar
const ACCIDENT_SECONDS = 30;

// Pergunta antes de descartar (no navegador da prévia, o confirm do browser)
const askLeave = (): Promise<boolean> => {
	if (Platform.OS === "web") return Promise.resolve(globalThis.confirm(C.leaveTitle));
	return new Promise((resolve) => {
		Alert.alert(C.leaveTitle, C.leaveBody, [
			{
				text: C.leaveCancel,
				style: "cancel",
				onPress: () => {
					resolve(false);
				},
			},
			{
				text: C.leaveConfirm,
				style: "destructive",
				onPress: () => {
					resolve(true);
				},
			},
		]);
	});
};

// Descarta a corrida: com ela parada, a tela da esteira volta sozinha para
// Correr (useRunTreadmill), que abre na rua com o mapa e todas as opções
const leave = (): void => {
	const run = useRunStore.getState();
	run.reset();
	run.setPlace("street");
};

// Seta de voltar da esteira (sem salvar a corrida)
export const useLeaveTreadmill = (seconds: number): (() => void) =>
	useCallback(() => {
		if (seconds < ACCIDENT_SECONDS) {
			leave();
			return;
		}
		void askLeave().then((isSure) => {
			if (isSure) leave();
		});
	}, [seconds]);
