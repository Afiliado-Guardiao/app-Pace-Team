import { useCallback } from "react";

import { useRouter } from "expo-router";

import { useNotificationFeed, useTeamRuns, useVirada } from "@/lib/data";
import { ME } from "@/lib/pace";
import { useStore } from "@/store";
import { IS_PREVIEW } from "@/constants/preview";
import { ROUTES } from "@/constants/routes";

import { HOME_COPY } from "../constants";

import { IStackCardId } from "./useHomeStack";

interface IUseHomeScreenReturn {
	userName: string;
	avatarUrl?: string;
	hasNotifications: boolean;
	openProfile: () => void;
	openNotifications: () => void;
	openTeam: () => void;
	// Card "Seus pontos": o Histórico mostra de que corrida veio cada ponto
	openPoints: () => void;
	openStackCard: (id: IStackCardId) => void;
}

// Sem nome no cadastro: "Atleta" (o nome do design só aparece na prévia)
const fallbackName = (): string => (IS_PREVIEW ? ME.name : HOME_COPY.athlete);

// Navegação do Início (perfil, notificações, equipe, Modo Virada, corrida da equipe).
export const useHomeScreen = (): IUseHomeScreenReturn => {
	const router = useRouter();
	const user = useStore((state) => state.user);
	const setHasSeenVirada = useStore((state) => state.setHasSeenVirada);
	const { view: teamRuns } = useTeamRuns();
	const { hasTeam } = useVirada();
	const { unreadCount } = useNotificationFeed();

	const openProfile = useCallback(() => {
		router.navigate(ROUTES.PROFILE);
	}, [router]);
	const openNotifications = useCallback(() => {
		router.push(ROUTES.NOTIFICATIONS);
	}, [router]);
	const openPoints = useCallback(() => {
		router.push(ROUTES.HISTORY);
	}, [router]);
	const openTeam = useCallback(() => {
		router.navigate(ROUTES.TEAM);
	}, [router]);
	// Sem equipe: aba Equipe. Virada: sempre a tela da disputa. Equipe sem corrida: Correr.
	const openStackCard = useCallback(
		(id: IStackCardId) => {
			if (!hasTeam && !teamRuns.hasTeam) {
				router.navigate(ROUTES.TEAM);
				return;
			}
			if (id === "virada") {
				setHasSeenVirada(true);
				// Sempre o Modo Virada: sem rival, a tela mostra "Ainda sem rival"
				router.push(ROUTES.VIRADA);
				return;
			}
			if (!teamRuns.hasRuns) {
				router.navigate(ROUTES.RUN);
				return;
			}
			router.push({ pathname: ROUTES.RUN_DETAIL, params: { mode: "team" } });
		},
		[router, setHasSeenVirada, hasTeam, teamRuns.hasTeam, teamRuns.hasRuns],
	);

	return {
		userName: user?.name || fallbackName(),
		avatarUrl: user?.avatarUrl ?? undefined,
		hasNotifications: unreadCount > 0,
		openProfile,
		openNotifications,
		openTeam,
		openPoints,
		openStackCard,
	};
};
