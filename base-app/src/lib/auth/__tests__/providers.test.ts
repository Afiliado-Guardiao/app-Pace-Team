import { Platform } from "react-native";

// "Continuar com Google" liga só onde o eas.json manda (hoje: Android). O
// iPhone continua só com Apple e e-mail, como está na App Store.
type IProviders = typeof import("../providers");

const ENV = { ...process.env };

const load = (os: "ios" | "android"): IProviders => {
	jest.resetModules();
	Object.defineProperty(Platform, "OS", { get: () => os, configurable: true });
	return jest.requireActual<IProviders>("../providers");
};

beforeEach(() => {
	process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID = "web.apps.googleusercontent.com";
	process.env.EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID = "ios.apps.googleusercontent.com";
	process.env.EXPO_PUBLIC_GOOGLE_SIGN_IN = "android";
});

afterAll(() => {
	process.env = ENV;
});

describe("login providers", () => {
	it("shows Google on Android (and no Apple)", () => {
		const providers = load("android");
		expect(providers.GOOGLE_SIGN_IN_ENABLED).toBe(true);
		expect(providers.APPLE_SIGN_IN_ENABLED).toBe(false);
	});

	it("keeps the iPhone as it is: Apple, no Google", () => {
		const providers = load("ios");
		expect(providers.GOOGLE_SIGN_IN_ENABLED).toBe(false);
		expect(providers.APPLE_SIGN_IN_ENABLED).toBe(true);
	});
});
