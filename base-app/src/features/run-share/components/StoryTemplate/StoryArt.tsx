import React from "react";

import { TreadmillCard } from "@/components/shared/TreadmillCard";
import { TREADMILL_VB } from "@/components/shared/TreadmillScene";
import { formatDuration, formatKm, formatPace } from "@/lib/pace";

import { SHARE_COPY } from "../../constants";
import { IStoryBox } from "../../utils/storyRoute";

import { StoryCrew } from "./StoryCrew";
import { StoryRoute } from "./StoryRoute";
import { IStoryRun } from "./types";

interface IStoryArtProps {
	box: IStoryBox;
	run: IStoryRun;
	// Traço do percurso (corrida na rua)
	line: { width: number; hasGlow?: boolean; solid?: string };
	// Raio das fotos de quem correu junto (null = sem fotos)
	crewRadius?: number | null;
}

// Esteira: o desenho (em pé) cabe numa área 20% mais alta que a do
// percurso, centrado (as métricas e a equipe ficam livres)
const GROW = 0.2;
const fitCard = (box: IStoryBox): { x: number; y: number; w: number } => {
	const ratio = TREADMILL_VB.width / TREADMILL_VB.height;
	const area = { y: box.y - (box.h * GROW) / 2, h: box.h * (1 + GROW) };
	const w = Math.min(box.w, area.h * ratio);
	const h = w / ratio;
	return { x: box.x + (box.w - w) / 2, y: area.y + (area.h - h) / 2, w };
};

// Arte do meio do story: na rua, o percurso (e as fotos de quem correu
// junto); na esteira, o desenho da esteira com os números no painel e o
// selo dourado quando a corrida foi comprovada pela foto.
export const StoryArt: React.FC<IStoryArtProps> = ({ box, run, line, crewRadius = 54 }) => {
	if (run.treadmill) {
		const card = fitCard(box);
		const display = {
			caption: SHARE_COPY.time,
			main: formatDuration(run.seconds),
			cells: [
				{ label: SHARE_COPY.pace, value: formatPace(run.km ? run.seconds / run.km : 0) },
				{ label: "KM", value: formatKm(run.km, 2) },
			],
		};
		return (
			<TreadmillCard
				width={card.w}
				isProven={run.treadmill.isProven}
				display={display}
				style={{ position: "absolute", left: card.x, top: card.y }}
			/>
		);
	}
	return (
		<>
			<StoryRoute
				box={box}
				lines={run.lines}
				lineWidth={line.width}
				hasGlow={line.hasGlow}
				solid={line.solid}
			/>
			{crewRadius === null ? null : <StoryCrew box={box} run={run} radius={crewRadius} />}
		</>
	);
};
