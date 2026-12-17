import { syncWatchRuns } from "../sync";
import { useWatchStore } from "../store";
import { IHealthWorkout } from "../types";

const mockImport = jest.fn();
const mockFetch = jest.fn();

jest.mock("@/lib/supabase", () => ({
	importWatchRun: (run: unknown) => mockImport(run),
}));
jest.mock("../native", () => ({
	fetchRunningWorkouts: (since: Date, canAsk: boolean) => mockFetch(since, canAsk),
}));

const workout = (uuid: string, meters: number): IHealthWorkout => ({
	uuid,
	startDate: new Date(Date.now() - 2 * 60 * 60 * 1000),
	endDate: new Date(Date.now() - 60 * 60 * 1000),
	durationSeconds: 1800,
	distance: { quantity: meters, unit: "meters" },
	avgHr: 150,
	sourceName: "Apple Watch",
	route: [],
});

beforeEach(() => {
	jest.clearAllMocks();
	useWatchStore.setState({
		connectedAt: Date.now() - 86_400_000,
		lastSyncAt: null,
		importedCount: 0,
	});
});

describe("corridas do relógio indo para o PACE TEAM", () => {
	it('manda as corridas do app Saúde (distância em "meters")', async () => {
		mockFetch.mockResolvedValue([workout("a", 5000), workout("b", 3200)]);
		mockImport.mockResolvedValue({ id: "ok" });
		await expect(syncWatchRuns()).resolves.toBe(2);
		expect(mockImport).toHaveBeenCalledTimes(2);
		expect(mockImport.mock.calls[0]?.[0]).toMatchObject({ externalId: "a", km: 5 });
		expect(useWatchStore.getState().lastSyncAt).not.toBeNull();
	});

	it("uma corrida recusada pelo servidor não trava as outras", async () => {
		mockFetch.mockResolvedValue([workout("velha", 5000), workout("nova", 4000)]);
		mockImport
			.mockRejectedValueOnce({ message: "watch_run_rejected" })
			.mockResolvedValueOnce({ id: "ok" });
		await expect(syncWatchRuns()).resolves.toBe(1);
	});

	it("sem internet: para e tenta de novo depois, sem marcar como buscado", async () => {
		mockFetch.mockResolvedValue([workout("a", 5000)]);
		mockImport.mockRejectedValueOnce(new TypeError("Network request failed"));
		await expect(syncWatchRuns()).rejects.toThrow("Network request failed");
		expect(useWatchStore.getState().lastSyncAt).toBeNull();
	});

	it("corrida que já estava lá não conta de novo", async () => {
		mockFetch.mockResolvedValue([workout("a", 5000)]);
		mockImport.mockResolvedValue(null);
		await expect(syncWatchRuns()).resolves.toBe(0);
	});
});
