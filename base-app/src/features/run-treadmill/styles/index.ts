import { ImageStyle, TextStyle, ViewStyle } from "react-native";

import { ITheme } from "@/theme";

const SIDE = 22;
const PHOTO = 120;

export const createTreadmillStyles = (theme: ITheme, insets: { top: number; bottom: number }) => {
	const { colors, spacing, typography } = theme.pace;
	// Texto sobre o desenho da esteira: sombra para ler em cima da lona
	const shadow: TextStyle = {
		textShadowColor: colors.textShadow,
		textShadowOffset: { width: 0, height: 2 },
		textShadowRadius: 10,
	};
	const secondary = (size: number): TextStyle => ({
		...shadow,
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
		scene: { position: "absolute", top: 0, left: 0, right: 0, bottom: 0 } as ViewStyle,
		// Corrida: os números ficam na tela do painel; aviso e botões embaixo
		stage: { flex: 1, alignItems: "center", gap: spacing[4] } as ViewStyle,
		spacerTop: { flex: 1 } as ViewStyle,
		label: { ...secondary(typography.sizes.sm), marginTop: spacing[2] } as TextStyle,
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
