import { ImageStyle, TextStyle, ViewStyle } from "react-native";

import { tracking } from "@/components/pace";
import { ITheme } from "@/theme";

const SIDE = 22;
const TIME = 64;
const PHOTO = 120;

export const createTreadmillStyles = (theme: ITheme, insets: { top: number; bottom: number }) => {
	const { colors, spacing, typography } = theme.pace;
	const secondary = (size: number): TextStyle => ({
		fontFamily: typography.fonts.medium,
		fontSize: size,
		color: colors.textSecondary,
	});

	return {
		root: {
			flex: 1,
			backgroundColor: colors.bgApp,
			paddingTop: insets.top + 8,
			paddingBottom: insets.bottom + spacing[5],
			paddingHorizontal: SIDE,
		} as ViewStyle,
		live: { flex: 1, alignItems: "center", justifyContent: "center", gap: spacing[6] } as ViewStyle,
		center: { alignItems: "center" } as ViewStyle,
		time: {
			fontFamily: typography.numericFonts.bold,
			fontSize: TIME,
			lineHeight: TIME,
			letterSpacing: tracking(-0.02, TIME),
			fontVariant: [...typography.tabularNums],
			color: colors.textPrimary,
		} as TextStyle,
		label: { ...secondary(typography.sizes.sm), marginTop: spacing[2] } as TextStyle,
		row: { flexDirection: "row", gap: spacing[8], alignItems: "flex-end" } as ViewStyle,
		value: {
			fontFamily: typography.numericFonts.bold,
			fontSize: typography.sizes.h2,
			color: colors.textPrimary,
			fontVariant: [...typography.tabularNums],
			textAlign: "center",
		} as TextStyle,
		small: { ...secondary(typography.sizes.label), textAlign: "center" } as TextStyle,
		warn: {
			...secondary(typography.sizes.sm),
			color: colors.statusWarning,
			textAlign: "center",
		} as TextStyle,
		controls: { flexDirection: "row", alignItems: "center", gap: spacing[4] } as ViewStyle,
		confirm: { gap: spacing[4], paddingTop: spacing[4] } as ViewStyle,
		title: {
			fontFamily: typography.fonts.extrabold,
			fontSize: typography.sizes.h3,
			color: colors.textPrimary,
		} as TextStyle,
		photoRow: { flexDirection: "row", gap: spacing[3], alignItems: "center" } as ViewStyle,
		photo: { width: PHOTO, height: PHOTO, borderRadius: 16 } as ImageStyle,
		photoActions: { flex: 1, gap: spacing[2] } as ViewStyle,
	};
};
