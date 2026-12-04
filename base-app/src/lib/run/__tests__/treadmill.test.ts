import { useRunStore } from "../runStore";
import { checkTreadmillKm, maxTreadmillKm, parseKm, stepsToKm } from "../treadmill";

describe("corrida na esteira", () => {
	it("estima a distância pelos passos", () => {
		expect(stepsToKm(5000)).toBeCloseTo(5.25, 2);
		expect(stepsToKm(-10)).toBe(0);
	});

	it("aceita o painel até 30% acima da estimativa", () => {
		expect(maxTreadmillKm(5)).toBe(6.5);
		expect(checkTreadmillKm(6.4, 5)).toBe("ok");
		expect(checkTreadmillKm(6.6, 5)).toBe("tooFar");
		expect(checkTreadmillKm(null, 5)).toBe("empty");
	});

	it("entende vírgula e ponto no painel", () => {
		expect(parseKm("5,2")).toBe(5.2);
		expect(parseKm(" 5.25 ")).toBe(5.25);
		expect(parseKm("abc")).toBeNull();
		expect(parseKm("0")).toBeNull();
	});

	it("no fim, salva como esteira com a estimativa e sem percurso", () => {
		const store = useRunStore.getState();
		store.setPlace("treadmill");
		store.start();
		store.addSteps(4000);
		const result = useRunStore.getState().finish({ km: 4.5, estimatedKm: 4.2, proofUri: "x.jpg" });
		expect(result).toMatchObject({ km: 4.5, place: "treadmill", estimatedKm: 4.2, points: [] });
	});

	it("na esteira não dá para correr junto (sem posição)", () => {
		useRunStore.getState().setMode("team");
		useRunStore.getState().setPlace("treadmill");
		expect(useRunStore.getState().mode).toBe("free");
	});

	it("corrida na rua não leva nada da esteira", () => {
		useRunStore.getState().setPlace("street");
		useRunStore.getState().start();
		const result = useRunStore.getState().finish();
		expect(result.place).toBe("street");
		expect(result.estimatedKm).toBeUndefined();
	});
});
