import React from "react";
import { Image, StyleProp, View, ViewStyle } from "react-native";

import Animated, { EntryOrExitLayoutType } from "react-native-reanimated";

import {
	ITreadmillDisplay,
	TREADMILL_VB as VB,
	TreadmillScene,
} from "@/components/shared/TreadmillScene";
import { useTheme } from "@/theme";

import { TREADMILL_SEAL } from "./sealArt";

export { SEAL_STAMP, SEAL_STAMP_LANDS_MS } from "./sealStamp";
export { TreadmillThumb } from "./TreadmillThumb";

interface ITreadmillCardProps {
	// Largura do cartão; a altura segue a proporção do desenho
	width: number;
	// Tirou a foto do painel: o selo dourado vai no canto de cima, à esquerda
	isProven: boolean;
	// Números da corrida na tela do painel
	display?: ITreadmillDisplay;
	style?: StyleProp<ViewStyle>;
	// Entrada do selo (ex.: SEAL_STAMP, o carimbo no fim da corrida)
	sealEntering?: EntryOrExitLayoutType;
}

// Proporções em relação à largura do cartão
const RADIUS = 0.08;
const BORDER = 0.006;
const SEAL = 0.4;
const SEAL_OUT = 0.05;

// Desenho da esteira parado (pés na pose da passada) num cartão arredondado,
// com o selo de corrida comprovada: arte do compartilhar e do postar.
export const TreadmillCard: React.FC<ITreadmillCardProps> = ({
	width,
	isProven,
	display,
	style,
	sealEntering,
}) => {
	const { theme } = useTheme();
	const height = (width * VB.height) / VB.width;
	const seal = width * SEAL;

	return (
		<View style={[{ width, height }, style]} pointerEvents="none" testID="treadmill-card">
			<View
				style={{
					width,
					height,
					borderRadius: width * RADIUS,
					borderWidth: Math.max(1, width * BORDER),
					borderColor: theme.pace.colors.glassBorder,
					overflow: "hidden",
				}}
			>
				<TreadmillScene size={{ width, height }} display={display} />
			</View>
			{isProven ? (
				<Animated.View
					entering={sealEntering}
					style={{
						position: "absolute",
						left: -width * SEAL_OUT,
						top: -width * SEAL_OUT,
						width: seal,
						height: seal,
					}}
				>
					<Image
						source={TREADMILL_SEAL}
						style={{ width: seal, height: seal }}
						resizeMode="contain"
						testID="treadmill-seal"
					/>
				</Animated.View>
			) : null}
		</View>
	);
};
