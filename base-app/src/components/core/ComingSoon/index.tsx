import React from "react";
import { Text, View } from "react-native";

import { GlassCard, Highlight, ScreenBackground, ScreenScroll } from "@/components/pace";
import { ITheme, useTheme } from "@/theme";
import { pickText } from "@/i18n";

interface IComingSoonProps {
	title: string;
	highlight: string;
}

const TOP = 150;
const TITLE_SIZE = 34;

const createComingSoonStyles = (theme: ITheme) => {
	const { colors, typography } = theme.pace;
	return {
		root: { flex: 1 },
		title: {
			marginTop: TOP,
			fontFamily: typography.fonts.extrabold,
			fontSize: TITLE_SIZE,
			lineHeight: TITLE_SIZE * 1.12,
			color: colors.textPrimary,
		},
		text: {
			fontFamily: typography.fonts.medium,
			fontSize: typography.sizes.ui,
			lineHeight: typography.sizes.ui * 1.5,
			color: colors.textSecondary,
		},
	};
};

// Aviso da tela provisória (lido na hora de desenhar, na língua atual)
const comingSoonText = (): string =>
	pickText("Esta tela está sendo montada a partir do design aprovado e entra na próxima etapa.", {
		"en-US": "This screen is being built from the approved design and arrives in the next stage.",
		"es-ES":
			"Esta pantalla se está montando a partir del diseño aprobado y llega en la próxima etapa.",
		"fr-FR":
			"Cet écran est en cours de création à partir du design validé et arrive à la prochaine étape.",
		"de-DE":
			"Dieser Bildschirm wird nach dem freigegebenen Design gebaut und kommt im nächsten Schritt.",
		"it-IT":
			"Questa schermata è in costruzione a partire dal design approvato e arriva nella prossima fase.",
	});

// Tela provisória das abas que ainda estão sendo portadas do design.
export const ComingSoon: React.FC<IComingSoonProps> = ({ title, highlight }) => {
	const { theme } = useTheme();
	const styles = createComingSoonStyles(theme);
	const text = comingSoonText();

	return (
		<View style={styles.root}>
			<ScreenBackground />
			<ScreenScroll hasRail>
				<Text style={styles.title}>
					{title}
					{"\n"}
					<Highlight>{highlight}</Highlight>
				</Text>
				<GlassCard>
					<Text style={styles.text}>{text}</Text>
				</GlassCard>
			</ScreenScroll>
		</View>
	);
};
