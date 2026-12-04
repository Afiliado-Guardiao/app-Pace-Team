import { useWatchStore } from "../store";

describe("relógio já conectado antes da correção", () => {
	it("ao atualizar o app, busca de novo as corridas recentes", () => {
		const { migrate } = useWatchStore.persist.getOptions();
		const old = { connectedAt: 1, lastSyncAt: 999, importedCount: 0 };
		expect(migrate?.(old, 0)).toMatchObject({ connectedAt: 1, lastSyncAt: null });
		expect(migrate?.(old, 2)).toMatchObject({ lastSyncAt: 999 });
	});
});
