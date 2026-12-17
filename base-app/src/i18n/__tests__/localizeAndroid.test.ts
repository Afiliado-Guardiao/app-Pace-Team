import { Platform } from "react-native";

jest.mock("../config", () => ({ i18n: { language: "pt-BR" } }));

// No Android os métodos de listas de textos (map, filter…) passam pelo Proxy
// que troca "iPhone" por "celular" — e precisam continuar sabendo qual é a lista
// (a tela de boas-vindas quebrava com "Cannot convert undefined value to object")
type ILocalize = typeof import("../localize").localize;

const loadAndroid = (): ILocalize => {
	jest.resetModules();
	Object.defineProperty(Platform, "OS", { get: () => "android", configurable: true });
	return jest.requireActual<typeof import("../localize")>("../localize").localize;
};

describe("localize no Android", () => {
	it("keeps list methods working (map, filter, find)", () => {
		const localize = loadAndroid();
		const notes = localize(
			[
				{ text: "conecte o iPhone", x: 1 },
				{ text: "bora correr", x: 2 },
			],
			{},
		);
		expect(notes.map((n) => n.text)).toEqual(["conecte o celular", "bora correr"]);
		expect(notes.filter((n) => n.x > 1)).toHaveLength(1);
		expect(notes.find((n) => n.x === 1)?.text).toBe("conecte o celular");
	});

	it("still swaps the word in text functions", () => {
		const localize = loadAndroid();
		const copy = localize({ hint: (n: string): string => `${n} no iPhone` }, {});
		expect(copy.hint("Passos")).toBe("Passos no celular");
	});
});
