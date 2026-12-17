import { Platform } from "react-native";

import { signInWithGoogle } from "@/lib/supabase";

import { GOOGLE_IOS_CLIENT_ID, GOOGLE_SIGN_IN_ENABLED, GOOGLE_WEB_CLIENT_ID } from "./providers";
import { useTeamHandoffStore } from "./teamHandoffStore";

export type IGoogleSignInResult = "ok" | "cancelled" | "unavailable";

let isConfigured = false;

// Login com Google nativo (iPhone e Android) → token validado pelo Supabase
// Auth, igual ao da Apple. Desligado (providers.ts), devolve "unavailable".
export async function signInWithGoogleNative(): Promise<IGoogleSignInResult> {
	if (!GOOGLE_SIGN_IN_ENABLED) return "unavailable";
	const { GoogleSignin, isCancelledResponse, isErrorWithCode, statusCodes } = await import(
		"@react-native-google-signin/google-signin"
	);
	if (!isConfigured) {
		GoogleSignin.configure({
			webClientId: GOOGLE_WEB_CLIENT_ID,
			iosClientId: GOOGLE_IOS_CLIENT_ID || undefined,
		});
		isConfigured = true;
	}

	try {
		if (Platform.OS === "android") {
			await GoogleSignin.hasPlayServices({ showPlayServicesUpdateDialog: true });
		}
		const response = await GoogleSignin.signIn();
		if (isCancelledResponse(response)) return "cancelled";
		const { idToken } = response.data;
		if (!idToken) return "unavailable";
		const handoff = await signInWithGoogle({ idToken });
		// Equipe do onboarding: o Início avisa ou pergunta
		if (handoff && handoff.status !== "gone") useTeamHandoffStore.getState().setPending(handoff);
		return "ok";
	} catch (error) {
		if (!isErrorWithCode(error)) throw error;
		if (error.code === statusCodes.SIGN_IN_CANCELLED) return "cancelled";
		if (error.code === statusCodes.IN_PROGRESS) return "cancelled";
		if (error.code === statusCodes.PLAY_SERVICES_NOT_AVAILABLE) return "unavailable";
		throw error;
	}
}
