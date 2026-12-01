import { REVIEW_RULES, shouldAskReview } from "../rules";

const NOW = 1_800_000_000_000;
const good = { km: 5, status: "valid" as const, totalRuns: 3, lastAskedAt: null, now: NOW };

describe("pedido de avaliação depois da corrida", () => {
	it("pede depois de uma corrida boa de quem já usa o app", () => {
		expect(shouldAskReview(good)).toBe(true);
		expect(shouldAskReview({ ...good, status: "pending" })).toBe(true);
	});

	it("não pede em corrida curta, recusada ou na primeira corrida", () => {
		expect(shouldAskReview({ ...good, km: 0.6 })).toBe(false);
		expect(shouldAskReview({ ...good, status: "invalid" })).toBe(false);
		expect(shouldAskReview({ ...good, totalRuns: 1 })).toBe(false);
	});

	it("espera 60 dias desde o último pedido", () => {
		const day = 24 * 60 * 60 * 1000;
		expect(shouldAskReview({ ...good, lastAskedAt: NOW - 10 * day })).toBe(false);
		expect(shouldAskReview({ ...good, lastAskedAt: NOW - REVIEW_RULES.cooldownMs })).toBe(true);
	});
});
