import { i18n } from "../config";
import { localize, pickText } from "../localize";

jest.mock("../config", () => ({ i18n: { language: "pt-BR" } }));

const setLang = (lang: string): void => {
	(i18n as { language: string }).language = lang;
};

const COPY = localize(
	{
		title: "Pronto para correr?",
		hint: (km: string): string => `Até ${km} km`,
		nested: { ok: "Salvar", keep: "PACE TEAM" },
		modes: [
			{ id: "free", label: "Livre" },
			{ id: "dist", label: "Distância" },
		],
	},
	{
		"en-US": {
			title: "Ready to run?",
			hint: (km) => `Up to ${km} km`,
			nested: { ok: "Save" },
			modes: [{ label: "Free" }, { label: "Distance" }],
		},
	},
);

describe("textos na língua escolhida", () => {
	afterEach(() => {
		setLang("pt-BR");
	});

	it("português é o padrão", () => {
		expect(COPY.title).toBe("Pronto para correr?");
		expect(COPY.hint("6,5")).toBe("Até 6,5 km");
	});

	it("troca na hora para a língua escolhida, inclusive textos com números e listas", () => {
		setLang("en-US");
		expect(COPY.title).toBe("Ready to run?");
		expect(COPY.hint("6.5")).toBe("Up to 6.5 km");
		expect(COPY.nested.ok).toBe("Save");
		expect(COPY.modes.map((m) => m.label)).toEqual(["Free", "Distance"]);
		expect(COPY.modes[0]?.id).toBe("free");
	});

	it("o que não foi traduzido aparece em português", () => {
		setLang("en-US");
		expect(COPY.nested.keep).toBe("PACE TEAM");
		setLang("de-DE");
		expect(COPY.title).toBe("Pronto para correr?");
	});

	it("texto solto", () => {
		setLang("it-IT");
		expect(pickText("Hoje", { "it-IT": "Oggi" })).toBe("Oggi");
		expect(pickText("Hoje", { "en-US": "Today" })).toBe("Hoje");
	});
});
