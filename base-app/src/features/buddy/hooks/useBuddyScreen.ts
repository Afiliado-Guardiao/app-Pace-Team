import { Platform } from "react-native";

import { useRouter } from "expo-router";

import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useBuddyStore } from "@/lib/buddy/store";

import { BUDDY_SCREEN_COPY } from "../constants";

interface IUseBuddyScreenReturn {
	top: number;
	goalsLabel: string;
	// Atalho dos 2 toques atrás e despertador do Buddy: só existem no iPhone
	hasIphoneExtras: boolean;
	goBack: () => void;
}

// Cabeçalho da tela "Seu Buddy" (aberta pelo Perfil).
export const useBuddyScreen = (): IUseBuddyScreenReturn => {
	const router = useRouter();
	const insets = useSafeAreaInsets();
	const goals = useBuddyStore((s) => s.goals);

	return {
		top: Math.max(insets.top, 47) + 11,
		goalsLabel: BUDDY_SCREEN_COPY.goals(goals),
		hasIphoneExtras: Platform.OS !== "android",
		goBack: () => {
			router.back();
		},
	};
};
