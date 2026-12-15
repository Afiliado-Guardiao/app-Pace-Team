import { TextStyle, ViewStyle } from "react-native";

import { IGlassAppearance } from "@/components/pace";
import { ITheme } from "@/theme";

interface ITreadmillProofStyles {
	backdrop: ViewStyle;
	card: ViewStyle;
	appearance: IGlassAppearance;
	art: ViewStyle;
	title: TextStyle;
	body: TextStyle;
}

export const createTreadmillProofStyles = (theme: ITheme): ITreadmillProofStyles => {
	const { blur, colors, spacing, typography } = theme.pace;
	return {
		backdrop: {
			flex: 1,
			justifyContent: "center",
			paddingHorizontal: spacing[5],
			backgroundColor: colors.surfaceScrim,
		},
		card: { padding: spacing[5], gap: spacing[3], alignItems: "center" },
		appearance: {
			fill: { color: colors.glassPanel },
			blur: blur.intensity.glass,
			border: colors.glassBorderStrong,
			rim: true,
			outerShadow: "0 24px 60px -18px rgba(0,0,0,.75)",
		},
		// Espaço para o selo, que sai um pouco para fora do desenho
		art: { marginTop: spacing[3], marginBottom: spacing[2] },
		title: {
			fontFamily: typography.fonts.extrabold,
			fontSize: typography.sizes.xl,
			color: colors.textPrimary,
			textAlign: "center",
		},
		body: {
			fontFamily: typography.fonts.medium,
			fontSize: typography.sizes.sm,
			lineHeight: typography.sizes.sm * 1.4,
			color: colors.textSecondary,
			textAlign: "center",
		},
	};
};
