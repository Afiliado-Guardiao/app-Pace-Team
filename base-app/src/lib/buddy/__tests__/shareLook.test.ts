import { toShareLook } from "../shareLook";

describe("Bud na bolinha do percurso (compartilhar e postar)", () => {
	it("vai com acessório pago do Studio", () => {
		expect(toShareLook({ color: "branco", accessories: ["viking"] })).toEqual({
			color: "branco",
			accessories: ["viking"],
		});
	});

	it("vai também com o visual grátis (ganho correndo ou sem acessório)", () => {
		expect(toShareLook({ color: "ouro", accessories: ["coroa", "oculos"] })).toEqual({
			color: "ouro",
			accessories: ["coroa", "oculos"],
		});
		expect(toShareLook({ color: "branco", accessories: [] })).toEqual({
			color: "branco",
			accessories: [],
		});
	});

	it("ignora dados estranhos de posts antigos", () => {
		expect(toShareLook(null)).toBeNull();
		expect(toShareLook({ color: "rosa-choque", accessories: ["viking"] })).toBeNull();
		expect(toShareLook({ color: "azul", accessories: ["viking", "inventado"] })).toEqual({
			color: "azul",
			accessories: ["viking"],
		});
	});
});
