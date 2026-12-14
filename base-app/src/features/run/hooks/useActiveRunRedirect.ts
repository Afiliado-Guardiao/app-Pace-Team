import { useCallback } from "react";
import { Alert, Platform } from "react-native";

import { useFocusEffect, useRouter } from "expo-router";

import { elapsedSeconds, useRunStore } from "@/lib/run";
import { ROUTES } from "@/constants/routes";

import { RUN_OPEN_TREADMILL as C } from "../constants";

// Ninguém fica tanto tempo na esteira: foi esquecida aberta, descarta sem
// perguntar
const STALE_TREADMILL_SECONDS = 4 * 60 * 60;

const discardTreadmill = (): void => {
	const run = useRunStore.getState();
	run.reset();
	run.setPlace("street");
};

// Continua a esteira aberta? (no navegador da prévia, o confirm do browser)
const askKeepTreadmill = (): Promise<boolean> => {
	if (Platform.OS === "web") return Promise.resolve(globalThis.confirm(`${C.title}\n\n${C.body}`));
	return new Promise((resolve) => {
		Alert.alert(
			C.title,
			C.body,
			[
				{
					text: C.discard,
					style: "destructive",
					onPress: () => {
						resolve(false);
					},
				},
				{
					text: C.keep,
					onPress: () => {
						resolve(true);
					},
				},
			],
			{ cancelable: false },
		);
	});
};

// Ao abrir a aba Corrida com uma corrida em andamento (app reaberto no meio):
// na rua, volta direto para ela (o GPS segue gravando). Na esteira, a aba
// mostra as opções de sempre e pergunta se continua ou descarta — nunca
// prende o atleta na esteira.
export const useActiveRunRedirect = (): void => {
	const router = useRouter();

	useFocusEffect(
		useCallback(() => {
			const run = useRunStore.getState();
			if (run.status === "idle") {
				// Versões antigas guardavam "esteira" escolhida: abre na rua
				if (run.place === "treadmill") run.setPlace("street");
				return;
			}
			if (run.place !== "treadmill") {
				router.push(ROUTES.RUN_LIVE);
				return;
			}
			if (elapsedSeconds(run) > STALE_TREADMILL_SECONDS) {
				discardTreadmill();
				return;
			}
			void askKeepTreadmill().then((keep) => {
				if (keep) router.push(ROUTES.RUN_TREADMILL);
				else discardTreadmill();
			});
		}, [router]),
	);
};
