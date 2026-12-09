import React from "react";

import { TreadmillCard } from "@/components/shared/TreadmillCard";
import { formatDuration, formatKm, formatPace } from "@/lib/pace";

import { POST_ART_COPY as COPY } from "./constants";

interface IPostTreadmillProps {
	isProven: boolean;
	seconds: number;
	km: number;
	// 1% da largura da arte
	cqw: number;
}

// Cartão do lado direito (as métricas ficam à esquerda, a equipe embaixo)
const CARD = { left: 49, top: 6, width: 45 } as const;

// Corrida na esteira no post: o desenho da esteira com os números no painel e,
// com a foto do painel, o selo dourado no canto de cima
export const PostTreadmill: React.FC<IPostTreadmillProps> = ({ isProven, seconds, km, cqw }) => (
	<TreadmillCard
		width={CARD.width * cqw}
		isProven={isProven}
		display={{
			caption: COPY.time,
			main: formatDuration(seconds),
			cells: [
				{ label: COPY.pace, value: formatPace(km > 0 ? seconds / km : 0) },
				{ label: "KM", value: formatKm(km, 2) },
			],
		}}
		style={{ position: "absolute", left: CARD.left * cqw, top: CARD.top * cqw }}
	/>
);
