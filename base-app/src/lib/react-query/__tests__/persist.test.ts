import AsyncStorage from "@react-native-async-storage/async-storage";

import { QueryClient } from "@tanstack/react-query";

import { restoreQueryCache } from "../persist";

jest.mock("expo-application", () => ({ nativeBuildVersion: "65" }));

const KEY = "pace-query-cache-65";
const RUNS = { runs: [{ id: "r1", km: "5,0" }], saved: [] };

beforeEach(async () => {
	jest.useFakeTimers();
	await AsyncStorage.clear();
});

afterEach(() => {
	jest.useRealTimers();
});

describe("corridas guardadas no aparelho (abrir sem internet)", () => {
	it("guarda as minhas corridas e deixa de fora o que não abre offline", async () => {
		const client = new QueryClient();
		await restoreQueryCache(client);
		client.setQueryData(["pace", "my-runs"], RUNS);
		client.setQueryData(["pace", "team-live", "online"], { mates: [] });
		jest.advanceTimersByTime(1500);
		await Promise.resolve();
		const raw = await AsyncStorage.getItem(KEY);
		const saved = JSON.parse(raw ?? "{}") as { state: { queries: { queryKey: unknown[] }[] } };
		expect(saved.state.queries.map((q) => q.queryKey)).toEqual([["pace", "my-runs"]]);
	});

	it("na abertura seguinte, as corridas já estão lá antes do servidor", async () => {
		const first = new QueryClient();
		await restoreQueryCache(first);
		first.setQueryData(["pace", "my-runs"], RUNS);
		jest.advanceTimersByTime(1500);
		await Promise.resolve();

		const next = new QueryClient();
		await restoreQueryCache(next);
		expect(next.getQueryData(["pace", "my-runs"])).toEqual(RUNS);
	});

	it("cópia de uma versão antiga do app é apagada", async () => {
		await AsyncStorage.setItem("pace-query-cache-60", "{}");
		await restoreQueryCache(new QueryClient());
		expect(await AsyncStorage.getItem("pace-query-cache-60")).toBeNull();
	});
});
