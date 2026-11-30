import * as Application from "expo-application";

import AsyncStorage from "@react-native-async-storage/async-storage";
import { dehydrate, hydrate, Query, QueryClient } from "@tanstack/react-query";

// O que o atleta pode olhar sem internet: as próprias corridas, números,
// equipe, ranking, feed e perfis já abertos. Fica no aparelho por 14 dias.
const OFFLINE_KEYS = new Set([
	"my-runs",
	"my-stats",
	"my-team",
	"ranking",
	"feed",
	"team",
	"athlete",
	"challenges",
	"team-achievements",
]);
const MAX_AGE = 1000 * 60 * 60 * 24 * 14;
const SAVE_DELAY = 1000;
// Uma cópia por versão do app (imagens do app mudam de número entre versões)
const PREFIX = "pace-query-cache-";
const STORAGE_KEY = `${PREFIX}${Application.nativeBuildVersion ?? "dev"}`;

interface ISavedCache {
	at: number;
	state: unknown;
}

export const isOfflineQuery = (query: Query): boolean =>
	query.state.status === "success" &&
	query.queryKey[0] === "pace" &&
	OFFLINE_KEYS.has(String(query.queryKey[1]));

const readSaved = async (): Promise<ISavedCache | null> => {
	const raw = await AsyncStorage.getItem(STORAGE_KEY);
	if (!raw) return null;
	const saved = JSON.parse(raw) as ISavedCache;
	return Date.now() - saved.at < MAX_AGE ? saved : null;
};

// Cópias de versões antigas do app não servem mais
const dropOldCopies = async (): Promise<void> => {
	const keys = await AsyncStorage.getAllKeys();
	const old = keys.filter((k) => k.startsWith(PREFIX) && k !== STORAGE_KEY);
	if (old.length > 0) await AsyncStorage.multiRemove(old);
};

// Guarda no aparelho os dados que abrem sem internet e, na abertura, traz de
// volta o que foi guardado: o app mostra na hora e atualiza quando conectar.
export const restoreQueryCache = async (client: QueryClient): Promise<void> => {
	// Os dados guardados não somem da memória enquanto o app está aberto
	OFFLINE_KEYS.forEach((key) => {
		client.setQueryDefaults(["pace", key], { gcTime: MAX_AGE });
	});
	try {
		const saved = await readSaved();
		if (saved) hydrate(client, saved.state);
		await dropOldCopies();
	} catch {
		// Cópia estragada: começa do zero (o servidor manda tudo de novo)
	}

	let timer: ReturnType<typeof setTimeout> | null = null;
	const save = (): void => {
		timer = null;
		const state = dehydrate(client, { shouldDehydrateQuery: isOfflineQuery });
		void AsyncStorage.setItem(STORAGE_KEY, JSON.stringify({ at: Date.now(), state })).catch(
			() => undefined,
		);
	};
	client.getQueryCache().subscribe((event) => {
		if (event.type !== "updated" && event.type !== "removed") return;
		timer ??= setTimeout(save, SAVE_DELAY);
	});
};
