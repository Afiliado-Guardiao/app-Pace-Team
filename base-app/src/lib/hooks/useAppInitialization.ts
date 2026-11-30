import { useCallback, useEffect, useState } from "react";

import { useFonts } from "expo-font";
import * as SplashScreen from "expo-splash-screen";
import {
	Inter_400Regular,
	Inter_500Medium,
	Inter_600SemiBold,
	Inter_700Bold,
} from "@expo-google-fonts/inter";

import { paceFontAssets } from "@/theme/pace/fonts";
import { queryClient, restoreQueryCache } from "@/lib/react-query";
import { ensureSession, onAuthChange, restoreOfflineUser, syncAuthState } from "@/lib/supabase";
import { useStore } from "@/store";
import { initializeI18n } from "@/i18n";
import { IS_PREVIEW } from "@/constants/preview";

void SplashScreen.preventAutoHideAsync();

// Sem internet, o login vencido fica até 30 s tentando renovar: a abertura
// espera no máximo isso e entra com o atleta guardado no aparelho (quando a
// conexão voltar, o login renova sozinho e tudo atualiza)
const BOOT_WAIT_MS = 4000;

const startSession = async (): Promise<void> => {
	// Garante uma sessão anônima para o onboarding pré-cadastro.
	await ensureSession();
	await syncAuthState();
};

const startSessionWithin = async (ms: number): Promise<void> => {
	let timer: ReturnType<typeof setTimeout> | undefined;
	const late = new Promise<"late">((resolve) => {
		timer = setTimeout(() => {
			resolve("late");
		}, ms);
	});
	// Depois do prazo, segue em segundo plano (erro aí não derruba o app)
	const session = startSession();
	const result = await Promise.race([session, late]);
	clearTimeout(timer);
	if (result === "late") {
		session.catch(() => undefined);
		await restoreOfflineUser();
		return;
	}
	await session;
};

export const useAppInitialization = (): {
	isReady: boolean;
	error: Error | null;
	onLayoutRootView: () => void;
} => {
	const [isReady, setIsReady] = useState(false);
	const [isInitialized, setIsInitialized] = useState(false);
	const [error, setError] = useState<Error | null>(null);

	const hasHydrated = useStore((state) => state._hasHydrated);
	const hasApp = useStore((state) => state.isAuthenticated || state.isCompleted);

	const [fontsLoaded, fontError] = useFonts({
		Inter_400Regular,
		Inter_500Medium,
		Inter_600SemiBold,
		Inter_700Bold,
		// Inter é também a letra da marca; Montserrat etc. do design system
		...paceFontAssets,
	});

	useEffect(() => {
		// Mantém o store sincronizado com a sessão do Supabase (login/logout).
		const subscription = onAuthChange(() => {
			void syncAuthState();
		});

		const initialize = async (): Promise<void> => {
			try {
				await initializeI18n();
				// Prévia por link: sem servidor (o link bloqueia chamadas externas)
				if (IS_PREVIEW) return;
				// Corridas, equipe e perfil guardados: abrem mesmo sem internet
				await restoreQueryCache(queryClient);
				await startSessionWithin(BOOT_WAIT_MS);
			} catch (err) {
				setError(err as Error);
			} finally {
				setIsInitialized(true);
			}
		};

		void initialize();

		return () => {
			subscription.unsubscribe();
		};
	}, []);

	useEffect(() => {
		if ((fontsLoaded || fontError) && hasHydrated && isInitialized && !error) {
			setIsReady(true);
		}
	}, [fontsLoaded, fontError, hasHydrated, isInitialized, error]);

	const onLayoutRootView = useCallback(() => {
		// Quem já tem o app: a BootSplash esconde quando a foto dela estiver pronta
		if (isReady && !hasApp) {
			void SplashScreen.hideAsync();
		}
	}, [isReady, hasApp]);

	// Na prévia, fonte que não carregar cai na do sistema em vez de travar o app
	return { isReady, error: error || (IS_PREVIEW ? null : fontError), onLayoutRootView };
};
