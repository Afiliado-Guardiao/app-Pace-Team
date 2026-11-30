import AsyncStorage from "@react-native-async-storage/async-storage";

import { AuthRetryableFetchError } from "@supabase/supabase-js";

import { useStore } from "@/store";

import { ensureSession, syncAuthState } from "../auth";

const mockGetSession = jest.fn();
const mockSignInAnonymously = jest.fn();
const mockProfile = jest.fn();

jest.mock("../client", () => ({
	AUTH_STORAGE_KEY: "sb-test-auth-token",
	supabase: {
		auth: {
			getSession: () => mockGetSession(),
			signInAnonymously: () => mockSignInAnonymously(),
		},
		from: () => ({ select: () => ({ eq: () => ({ maybeSingle: () => mockProfile() }) }) }),
		storage: { from: () => ({ getPublicUrl: () => ({ data: { publicUrl: "x" } }) }) },
	},
}));
jest.mock("../sharedAuthStorage", () => {
	const mod = jest.requireMock<{
		getItem: (k: string) => Promise<string | null>;
		default?: { getItem: (k: string) => Promise<string | null> };
	}>("@react-native-async-storage/async-storage");
	const storage = mod.default ?? mod;
	return { sharedAuthStorage: { getItem: (k: string) => storage.getItem(k) } };
});
jest.mock("../teamHandoff", () => ({}));

const offline = new AuthRetryableFetchError("Network request failed", 0);
const SAVED = { id: "u1", name: "Wesley", email: "w@x.com" };

beforeEach(async () => {
	jest.clearAllMocks();
	await AsyncStorage.clear();
	useStore.getState().setUser(null);
});

describe("abrir sem internet", () => {
	it("login vencido sem internet: não cria conta nova nem trava a abertura", async () => {
		mockGetSession.mockResolvedValue({ data: { session: null }, error: offline });
		await expect(ensureSession()).resolves.toBeUndefined();
		expect(mockSignInAnonymously).not.toHaveBeenCalled();
	});

	it("primeira abertura sem internet: não derruba o app", async () => {
		mockGetSession.mockResolvedValue({ data: { session: null }, error: null });
		mockSignInAnonymously.mockResolvedValue({ error: offline });
		await expect(ensureSession()).resolves.toBeUndefined();
	});

	it("entra com o atleta guardado no aparelho, se é o mesmo do login salvo", async () => {
		await AsyncStorage.setItem("sb-test-auth-token", JSON.stringify({ user: { id: "u1" } }));
		await AsyncStorage.setItem("pace-last-user", JSON.stringify(SAVED));
		mockGetSession.mockResolvedValue({ data: { session: null }, error: offline });
		await syncAuthState();
		expect(useStore.getState().isAuthenticated).toBe(true);
		expect(useStore.getState().user?.name).toBe("Wesley");
	});

	it("perfil não carrega (sem internet): continua logado", async () => {
		await AsyncStorage.setItem("sb-test-auth-token", JSON.stringify({ user: { id: "u1" } }));
		await AsyncStorage.setItem("pace-last-user", JSON.stringify(SAVED));
		mockGetSession.mockResolvedValue({
			data: { session: { user: { id: "u1", is_anonymous: false } } },
			error: null,
		});
		mockProfile.mockResolvedValue({ data: null, error: { message: "Network request failed" } });
		await syncAuthState();
		expect(useStore.getState().user?.id).toBe("u1");
	});

	it("login de outra pessoa no aparelho: não usa o atleta guardado", async () => {
		await AsyncStorage.setItem("sb-test-auth-token", JSON.stringify({ user: { id: "u2" } }));
		await AsyncStorage.setItem("pace-last-user", JSON.stringify(SAVED));
		mockGetSession.mockResolvedValue({ data: { session: null }, error: offline });
		await syncAuthState();
		expect(useStore.getState().isAuthenticated).toBe(false);
	});

	it("saiu da conta (sem login): ninguém logado", async () => {
		mockGetSession.mockResolvedValue({ data: { session: null }, error: null });
		await syncAuthState();
		expect(useStore.getState().isAuthenticated).toBe(false);
	});
});
