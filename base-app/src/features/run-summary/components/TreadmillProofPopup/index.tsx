import React from "react";
import { Modal, Text, View } from "react-native";

import Animated, { FadeIn, ZoomIn } from "react-native-reanimated";

import { Button, GlassSurface } from "@/components/pace";
import { SEAL_STAMP, TreadmillCard } from "@/components/shared/TreadmillCard";
import { ITreadmillDisplay } from "@/components/shared/TreadmillScene";
import { useTheme } from "@/theme";

import { RUN_SUMMARY_TREADMILL as C } from "../../constants";
import { ITreadmillProofPopup } from "../../hooks/useSummaryTreadmill";

import { createTreadmillProofStyles } from "./styles";

interface ITreadmillProofPopupProps {
	popup: ITreadmillProofPopup;
	width: number;
	display: ITreadmillDisplay;
}

const SHOW_ART = ZoomIn.duration(380);
const SHOW_TEXT = FadeIn.duration(400).delay(1100);

// Fim da corrida na esteira: os pés na esteira aparecem e, logo em seguida, o
// selo dourado carimba a imagem (com a foto do painel). OK leva ao resumo,
// de onde o Compartilhar e o Postar já saem com a esteira.
export const TreadmillProofPopup: React.FC<ITreadmillProofPopupProps> = ({
	popup,
	width,
	display,
}) => {
	const { theme } = useTheme();
	const styles = createTreadmillProofStyles(theme);

	if (!popup.isOpen) return null;

	return (
		<Modal transparent visible animationType="fade" statusBarTranslucent onRequestClose={popup.close}>
			<View style={styles.backdrop} testID="treadmill-proof-popup">
				<GlassSurface appearance={styles.appearance} radius={28} style={styles.card}>
					<Animated.View entering={SHOW_ART} style={styles.art}>
						<TreadmillCard
							width={width}
							isProven={popup.isProven}
							display={display}
							sealEntering={SEAL_STAMP}
						/>
					</Animated.View>
					<Animated.View entering={SHOW_TEXT}>
						<Text style={styles.title}>{popup.title}</Text>
						<Text style={styles.body}>{popup.body}</Text>
					</Animated.View>
					<Button size="lg" fullWidth onPress={popup.close} testID="treadmill-proof-ok">
						{C.ok}
					</Button>
				</GlassSurface>
			</View>
		</Modal>
	);
};
