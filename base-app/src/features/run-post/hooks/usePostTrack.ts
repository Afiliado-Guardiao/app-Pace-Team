import { useMemo } from "react";

import { IRunCrew, useLastRunCrew } from "@/lib/data";
import { useRunStore } from "@/lib/run";
import { IS_PREVIEW } from "@/constants/preview";

export interface IPostTrack extends IRunCrew {
	// Corrida na esteira: o desenho da esteira; com a foto do painel, o selo
	treadmill: { isProven: boolean } | null;
}

// Percurso de cada um que correu (a mesma turma em todo celular): foto, nome
// e quanto correu. Na prévia por link fica o traçado do design (menos na
// esteira, que mostra o desenho da esteira).
export const usePostTrack = (): IPostTrack | undefined => {
	const crew = useLastRunCrew();
	const last = useRunStore((s) => s.lastResult);
	const isTreadmill = last?.place === "treadmill";
	const isProven = Boolean(last?.proofUri);

	return useMemo(() => {
		const treadmill = isTreadmill ? { isProven } : null;
		if (IS_PREVIEW) return treadmill ? { route: [], lines: [], crew: [], treadmill } : undefined;
		return { ...crew, treadmill };
	}, [crew, isTreadmill, isProven]);
};
