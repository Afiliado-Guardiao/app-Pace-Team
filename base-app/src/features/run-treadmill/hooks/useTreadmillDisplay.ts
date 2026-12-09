import { useMemo } from "react";

import type { ITreadmillDisplay } from "@/components/shared/TreadmillScene";
import { formatDuration, formatKm, formatPace } from "@/lib/pace";

import { TREADMILL_COPY as C } from "../constants";

interface IUseTreadmillDisplayInput {
	isPaused: boolean;
	seconds: number;
	steps: number;
	estimatedKm: number;
}

// Siglas iguais às do painel de verdade (as mesmas em toda língua)
const PACE_LABEL = "PACE";
const KM_LABEL = "KM";

// O que vai na tela do painel da esteira: tempo grande, pace e km pelos
// passos e a contagem de passos
export const useTreadmillDisplay = (run: IUseTreadmillDisplayInput): ITreadmillDisplay =>
	useMemo(
		() => ({
			caption: run.isPaused ? C.paused : C.total,
			main: formatDuration(run.seconds),
			cells: [
				{
					label: PACE_LABEL,
					value: formatPace(run.estimatedKm > 0 ? run.seconds / run.estimatedKm : 0),
				},
				{ label: KM_LABEL, value: formatKm(run.estimatedKm, 2) },
				{ label: C.steps, value: String(run.steps) },
			],
		}),
		[run.isPaused, run.seconds, run.steps, run.estimatedKm],
	);
