import { useMutation, useQueryClient } from "@tanstack/react-query";

import {
	createTeam,
	inviteToTeam,
	joinTeamByCode,
	leaveTeam,
	respondInvite,
	transferCaptain,
	updateTeam,
} from "@/lib/supabase";
import { IS_PREVIEW } from "@/constants/preview";

import { DATA_COPY } from "./copy";
import { DATA_KEYS } from "./keys";

// Na prévia por link as ações só fingem dar certo (não há sessão).
const live =
	<A extends unknown[], R>(fn: (...args: A) => Promise<R>) =>
	(...args: A): Promise<R | undefined> =>
		IS_PREVIEW ? Promise.resolve(undefined) : fn(...args);

// Ações de equipe; cada uma recarrega equipe, convites e ranking.
export const useTeamActions = () => {
	const client = useQueryClient();
	const refresh = (): void => {
		void client.invalidateQueries({ queryKey: DATA_KEYS.myTeam });
		void client.invalidateQueries({ queryKey: DATA_KEYS.myInvites });
		void client.invalidateQueries({ queryKey: DATA_KEYS.rankingAll });
		void client.invalidateQueries({ queryKey: DATA_KEYS.teamLiveAll });
		void client.invalidateQueries({ queryKey: DATA_KEYS.notifications });
	};

	const create = useMutation({ mutationFn: live(createTeam), onSuccess: refresh });
	const update = useMutation({ mutationFn: live(updateTeam), onSuccess: refresh });
	const joinByCode = useMutation({ mutationFn: live(joinTeamByCode), onSuccess: refresh });
	const leave = useMutation({ mutationFn: live(leaveTeam), onSuccess: refresh });
	const invite = useMutation({ mutationFn: live(inviteToTeam), onSuccess: refresh });
	// Capitão passa a faixa para outro integrante (o Pro da equipe segue igual)
	const transfer = useMutation({ mutationFn: live(transferCaptain), onSuccess: refresh });
	const respond = useMutation({
		mutationFn: (params: { inviteId: string; accept: boolean }) =>
			live(respondInvite)(params.inviteId, params.accept),
		onSuccess: refresh,
	});

	return { create, update, joinByCode, leave, invite, respond, transfer };
};

// Mensagem amigável para os erros das funções de equipe.
export const teamErrorMessage = (error: unknown): string => {
	const text = error instanceof Error ? error.message : String(error);
	if (text.includes("already_in_team")) return DATA_COPY.errors.alreadyInTeam;
	if (text.includes("team_full")) return DATA_COPY.errors.teamFull;
	if (text.includes("team_not_found")) return DATA_COPY.errors.teamNotFound;
	if (text.includes("invite_not_found")) return DATA_COPY.errors.inviteNotFound;
	if (text.includes("no_team")) return DATA_COPY.errors.noTeam;
	if (text.includes("not_captain")) return DATA_COPY.errors.notCaptain;
	if (text.includes("not_member")) return DATA_COPY.errors.notMember;
	if (text.includes("team_too_small")) return DATA_COPY.errors.teamTooSmall;
	return DATA_COPY.errors.generic;
};
