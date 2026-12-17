import { TextStyle, ViewStyle } from "react-native";

import { ITheme } from "@/theme";

import { DIM_OPACITY } from "./constants";

interface ITileMapStyles {
	frame: ViewStyle;
	dim: ViewStyle;
	attribution: TextStyle;
}

const ATTRIBUTION_SIZE = 9;

export const createTileMapStyles = (theme: ITheme): ITileMapStyles => {
	const { colors, spacing, typography } = theme.pace;
	return {
		frame: { overflow: "hidden" },
		// Escurece o mapa claro do OpenStreetMap (o app é preto)
		dim: {
			position: "absolute",
			top: 0,
			left: 0,
			right: 0,
			bottom: 0,
			backgroundColor: colors.bgScreenBase,
			opacity: DIM_OPACITY,
		},
		// Crédito pedido pelo OpenStreetMap
		attribution: {
			position: "absolute",
			right: spacing[1],
			bottom: spacing[1],
			fontFamily: typography.fonts.semibold,
			fontSize: ATTRIBUTION_SIZE,
			color: colors.textSecondary,
		},
	};
};
