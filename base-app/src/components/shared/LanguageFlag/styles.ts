import { TextStyle, ViewStyle } from "react-native";

import { IGlassAppearance } from "@/components/pace";
import { ITheme } from "@/theme";

export const createLanguageFlagStyles = (theme: ITheme, size: number) => {
	const { blur, colors, shadows, spacing, typography } = theme.pace;
	return {
		surface: {
			width: size,
			height: size,
			alignItems: "center",
			justifyContent: "center",
		} as ViewStyle,
		appearance: {
			fill: { color: colors.glass2 },
			blur: blur.intensity.glass,
			border: colors.glassBorder,
			rim: true,
			innerShadow: shadows.innerHighlight,
		} as IGlassAppearance,
		flag: { fontSize: size * 0.5, lineHeight: size * 0.62 } as TextStyle,
		list: { gap: spacing[1] } as ViewStyle,
		row: {
			flexDirection: "row",
			alignItems: "center",
			gap: spacing[3],
			paddingVertical: spacing[3],
			paddingHorizontal: spacing[3],
			borderRadius: 16,
		} as ViewStyle,
		rowOn: { backgroundColor: colors.accentSoft } as ViewStyle,
		rowFlag: { fontSize: 24 } as TextStyle,
		rowLabel: {
			flex: 1,
			fontFamily: typography.fonts.semibold,
			fontSize: typography.sizes.ui,
			color: colors.textPrimary,
		} as TextStyle,
		checkColor: colors.accent,
	};
};
