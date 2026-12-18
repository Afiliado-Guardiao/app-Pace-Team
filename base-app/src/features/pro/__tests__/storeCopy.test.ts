import { Platform } from "react-native";

let mockLanguage = "pt-BR";
jest.mock("@/i18n/config", () => ({
	i18n: {
		get language() {
			return mockLanguage;
		},
	},
}));

// A compra é pela Apple no iPhone e pela Google Play no Android: cada
// celular mostra a loja certa, e o iPhone continua com os textos de sempre
type IPro = typeof import("../constants");

const load = (os: "ios" | "android"): IPro => {
	jest.resetModules();
	Object.defineProperty(Platform, "OS", { get: () => os, configurable: true });
	return jest.requireActual<IPro>("../constants");
};

const LANGS = ["pt-BR", "en-US", "es-ES", "fr-FR", "de-DE", "it-IT"];

afterEach(() => {
	mockLanguage = "pt-BR";
});

describe("PRO store texts", () => {
	it("keeps the iPhone texts exactly as before (Apple)", () => {
		const { PRO_COPY, PRO_PT, PRO_TOASTS, PRO_TOASTS_PT } = load("ios");
		expect(PRO_COPY.confirming).toBe(PRO_PT.confirming);
		expect(PRO_COPY.legal).toBe(PRO_PT.legal);
		expect(PRO_COPY.doneBody).toBe(PRO_PT.doneBody);
		expect(PRO_TOASTS.pending.message).toBe(PRO_TOASTS_PT.pending.message);
		expect(PRO_COPY.legal).toContain("Ajustes › [seu nome] › Assinaturas");
		mockLanguage = "en-US";
		expect(PRO_COPY.confirming).toBe("Confirming with Apple…");
	});

	it("talks about Google Play on Android, in every language", () => {
		const { PRO_COPY, PRO_TOASTS } = load("android");
		for (const lang of LANGS) {
			mockLanguage = lang;
			const texts = [
				PRO_COPY.confirming,
				PRO_COPY.legal,
				PRO_COPY.doneBody,
				PRO_TOASTS.nothingToRestore.message,
				PRO_TOASTS.pending.message,
			];
			for (const text of texts) expect(text).not.toMatch(/Apple/);
			expect(PRO_COPY.legal).toContain("Play Store");
		}
	});

	it("keeps the translated toast titles on Android", () => {
		const { PRO_TOASTS } = load("android");
		mockLanguage = "en-US";
		expect(PRO_TOASTS.nothingToRestore.title).toBe("No subscription found");
		expect(PRO_TOASTS.nothingToRestore.message).toContain("Google account");
	});
});
