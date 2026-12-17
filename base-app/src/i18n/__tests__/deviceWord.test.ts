import { Platform } from "react-native";

type IToDeviceWord = typeof import("../deviceWord").toDeviceWord;

const load = (os: string): IToDeviceWord => {
	jest.resetModules();
	Object.defineProperty(Platform, "OS", { get: () => os, configurable: true });
	return jest.requireActual<typeof import("../deviceWord")>("../deviceWord").toDeviceWord;
};

describe("toDeviceWord", () => {
	it("keeps the text on iPhone", () => {
		expect(load("ios")("o iPhone conta seus passos", "pt-BR")).toBe("o iPhone conta seus passos");
	});

	it("says celular / phone on Android", () => {
		const fn = load("android");
		expect(fn("Sem GPS: o iPhone conta seus passos", "pt-BR")).toBe(
			"Sem GPS: o celular conta seus passos",
		);
		expect(fn("Libere nos Ajustes do iPhone.", "pt-BR")).toBe(
			"Libere nas Configurações do celular.",
		);
		expect(fn("your iPhone counts your steps", "en-US")).toBe("your phone counts your steps");
		expect(fn("l'iPhone compte vos pas", "fr-FR")).toBe("le téléphone compte vos pas");
		expect(fn("sull'iPhone", "it-IT")).toBe("sul telefono");
	});

	it("drops Siri sentences on Android only", () => {
		const text = "Sua hidratação acompanha seu ritmo. Pergunte também pela Siri.";
		expect(load("android")(text, "pt-BR")).toBe("Sua hidratação acompanha seu ritmo.");
		expect(load("android")("Barrinha de água no cartão do Bud e resposta pela Siri", "pt-BR")).toBe(
			"",
		);
		expect(load("android")("Deine Hydration folgt deinem Rhythmus. Frag auch Siri.", "de-DE")).toBe(
			"Deine Hydration folgt deinem Rhythmus.",
		);
		expect(load("ios")(text, "pt-BR")).toBe(text);
	});
});
