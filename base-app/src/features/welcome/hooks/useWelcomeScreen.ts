import { useCallback, useState } from "react";

import { useRouter } from "expo-router";

import { IFloatingToastData, useFloatingToast } from "@/components/pace";
import { signInWithAppleNative } from "@/lib/auth/appleSignIn";
import { signInWithGoogleNative } from "@/lib/auth/googleSignIn";
import { APPLE_SIGN_IN_ENABLED, GOOGLE_SIGN_IN_ENABLED } from "@/lib/auth/providers";
import { startShortSetup } from "@/lib/onboarding";
import { useStore } from "@/store";
import { openLegalPage } from "@/constants/legal";
import { IS_PREVIEW } from "@/constants/preview";
import { ROUTES } from "@/constants/routes";

import { WELCOME_ROUTES, WELCOME_TOASTS } from "../constants";

type IProvider = "apple" | "google";

interface IUseWelcomeScreenReturn {
	busy: IProvider | null;
	toast: IFloatingToastData | null;
	showCatalogShortcut: boolean;
	handleApple: () => void;
	handleGoogle: () => void;
	// Google: só aparece onde já foi configurado e testado (providers.ts)
	showApple: boolean;
	showGoogle: boolean;
	// Sem login social (Android hoje): o e-mail vira o botão principal
	hasSocial: boolean;
	handleEmail: () => void;
	handleTerms: () => void;
	handlePrivacy: () => void;
	handleOpenCatalog: () => void;
}

// Conta criada agora (Apple pela primeira vez): vai para o onboarding
const NEW_ACCOUNT_MS = 10 * 60_000;
// Depois do login: quis o Team Pro no onboarding → assinatura; conta nova
// que pulou o onboarding → onboarding; senão, o Início
const afterSignIn = () => {
	const { user, answers, setAnswer } = useStore.getState();
	if (answers.setupWantsPro === "1") {
		setAnswer("setupWantsPro", "");
		return ROUTES.PRO;
	}
	const isNew = user ? Date.now() - new Date(user.createdAt).getTime() < NEW_ACCOUNT_MS : false;
	if (!isNew || answers.setupDone === "1") return ROUTES.HOME;
	startShortSetup();
	return ROUTES.SETUP;
};

// Boas-vindas: Apple e Google (nativos + Supabase) e e-mail.
export const useWelcomeScreen = (): IUseWelcomeScreenReturn => {
	const router = useRouter();
	const { toast, showToast } = useFloatingToast();
	const [busy, setBusy] = useState<IProvider | null>(null);

	const handleApple = useCallback(() => {
		if (busy) return;
		// Prévia por link: entra direto com os dados de exemplo
		if (IS_PREVIEW) {
			router.replace(ROUTES.HOME);
			return;
		}
		setBusy("apple");
		signInWithAppleNative()
			.then((result) => {
				if (result === "ok") router.replace(afterSignIn());
				if (result === "unavailable") showToast(WELCOME_TOASTS.appleUnavailable);
			})
			.catch(() => {
				showToast(WELCOME_TOASTS.appleError);
			})
			.finally(() => {
				setBusy(null);
			});
	}, [busy, router, showToast]);

	const handleGoogle = useCallback(() => {
		if (busy) return;
		setBusy("google");
		signInWithGoogleNative()
			.then((result) => {
				if (result === "ok") router.replace(afterSignIn());
				if (result === "unavailable") showToast(WELCOME_TOASTS.google);
			})
			.catch(() => {
				showToast(WELCOME_TOASTS.google);
			})
			.finally(() => {
				setBusy(null);
			});
	}, [busy, router, showToast]);

	const handleEmail = useCallback(() => {
		router.push(ROUTES.LOGIN);
	}, [router]);

	const handleTerms = useCallback(() => {
		openLegalPage("terms");
	}, []);
	const handlePrivacy = useCallback(() => {
		openLegalPage("privacy");
	}, []);

	const handleOpenCatalog = useCallback(() => {
		router.push(WELCOME_ROUTES.CATALOG);
	}, [router]);

	return {
		busy,
		toast,
		showCatalogShortcut: __DEV__,
		handleApple,
		handleGoogle,
		showApple: APPLE_SIGN_IN_ENABLED,
		showGoogle: GOOGLE_SIGN_IN_ENABLED,
		hasSocial: APPLE_SIGN_IN_ENABLED || GOOGLE_SIGN_IN_ENABLED,
		handleEmail,
		handleTerms,
		handlePrivacy,
		handleOpenCatalog,
	};
};
