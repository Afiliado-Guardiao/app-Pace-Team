import React from "react";

import { Logo } from "@/components/pace";

interface IStoryLogoProps {
	x: number;
	y: number;
	width: number;
}

const RATIO = 215 / 1659;

// Logo PACE TEAM branco no rodapé do story (o Bud do atleta fica na bolinha
// do percurso, não mais no topo)
export const StoryLogo: React.FC<IStoryLogoProps> = ({ x, y, width }) => (
	<Logo
		variant="white"
		height={width * RATIO}
		style={{ position: "absolute", left: x, top: y, width }}
	/>
);
