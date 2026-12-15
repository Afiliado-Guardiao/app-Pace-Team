// Só a "última corrida" importa aqui (sem GPS, Supabase e módulos nativos)
jest.mock("@/lib/run", () => {
	let state: Record<string, unknown> = {};
	return {
		useRunStore: {
			setState: (partial: Record<string, unknown>) => {
				state = { ...state, ...partial };
			},
			getState: () => state,
		},
	};
});

import { useRunStore } from "@/lib/run";

import { setLastRun } from "../lastRun";

const BASE = {
	id: "run-1",
	startedAt: "2026-12-14T12:00:00.000Z",
	seconds: 309,
	km: 0.1,
	route: [] as [number, number][],
	status: "valid" as const,
	points: 0,
};

describe("setLastRun", () => {
	it("corrida na esteira aberta pelo Histórico mantém a esteira e o selo", () => {
		setLastRun({ ...BASE, place: "treadmill", proof: true });
		const last = useRunStore.getState().lastResult;
		expect(last?.place).toBe("treadmill");
		expect(Boolean(last?.proofUri)).toBe(true);
	});

	it("esteira sem a foto do painel fica sem o selo", () => {
		setLastRun({ ...BASE, place: "treadmill", proof: false });
		const last = useRunStore.getState().lastResult;
		expect(last?.place).toBe("treadmill");
		expect(last?.proofUri).toBeNull();
	});

	it("corrida na rua continua na rua", () => {
		setLastRun({ ...BASE, route: [[-23.5, -46.6]] });
		const last = useRunStore.getState().lastResult;
		expect(last?.place).toBe("street");
		expect(last?.proofUri).toBeNull();
	});
});
