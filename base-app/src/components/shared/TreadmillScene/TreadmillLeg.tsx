import React from "react";
import { Image } from "react-native";

import { TREADMILL_ART_IMAGES as IMAGES } from "./art";

interface ITreadmillLegProps {
	side: "left" | "right";
}

const FILL = { width: "100%", height: "100%" } as const;
const MIRROR = { transform: [{ scaleX: -1 }] } as const;

// Perna com o tênis, recortada da arte (a esquerda é o espelho da direita)
export const TreadmillLeg: React.FC<ITreadmillLegProps> = ({ side }) => (
	<Image
		source={IMAGES.leg}
		style={side === "left" ? [FILL, MIRROR] : FILL}
		resizeMode="stretch"
	/>
);
