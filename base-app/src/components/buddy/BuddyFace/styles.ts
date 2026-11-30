import { ViewStyle } from "react-native";

import { ITheme } from "@/theme";

import { BUDDY_H, BUDDY_W } from "../BuddyFigure";

// Quanto do círculo o quadro do Bud ocupa (o corpo é ~63% do quadro; sobra
// espaço para o acessório de cabeça) e o quanto ele desce do centro
const FRAME = 0.92;
const DROP = 0.06;

export const buddyFaceScale = (size: number): number => (size * FRAME) / BUDDY_W;

export const createBuddyFaceStyles = (
	theme: ITheme,
	size: number,
): { disc: ViewStyle; figure: ViewStyle } => {
	const scale = buddyFaceScale(size);
	return {
		disc: {
			width: size,
			height: size,
			borderRadius: size / 2,
			overflow: "hidden",
			backgroundColor: theme.pace.colors.bgApp,
		},
		figure: {
			position: "absolute",
			left: (size - BUDDY_W * scale) / 2,
			top: (size - BUDDY_H * scale) / 2 + size * DROP,
		},
	};
};
