import React from "react";
import { StyleProp, View, ViewStyle } from "react-native";

import Animated from "react-native-reanimated";

import { ILayoutSize, useLayoutSize, useSvgId } from "@/components/pace";

import { LEG, MIRROR_X, OVERSCAN,TREADMILL_ART as ART } from "./constants";
import { useTreadmillStride } from "./hooks/useTreadmillStride";
import { TreadmillBase } from "./TreadmillBase";
import { TreadmillBelt } from "./TreadmillBelt";
import { TreadmillLeg } from "./TreadmillLeg";
import { TreadmillShadow } from "./TreadmillShadow";
import { ITreadmillDisplay } from "./types";

export { TREADMILL_VB } from "./constants";
export type { ITreadmillDisplay } from "./types";

interface ITreadmillSceneProps {
	// true = lona andando e pés correndo (tela da corrida); false = pose parada
	isRunning?: boolean;
	// Tempo, pace e km na tela do painel
	display?: ITreadmillDisplay;
	// Tamanho fixo (arte do story); sem ele a cena mede o espaço que recebe
	size?: ILayoutSize;
	style?: StyleProp<ViewStyle>;
}

interface ICover {
	scale: number;
	box: ViewStyle;
	legs: { left: ViewStyle; right: ViewStyle };
}

const LAYER: ViewStyle = { position: "absolute", top: 0, left: 0, right: 0, bottom: 0 };
// Perna gira e cresce a partir do pé da arte (de onde vem o corpo)
const LEG_ORIGIN = `50% ${String(((ART.height - LEG.y) / LEG.height) * 100)}%`;
const LEFT_X = 2 * MIRROR_X - LEG.x - LEG.width;

// Arte cobre o espaço todo (como "cover"), presa em cima para o painel
// aparecer sempre; as bordas (OVERSCAN) ficam escondidas para o balanço
const coverOf = (size: ILayoutSize): ICover => {
	const scale = Math.max(
		size.width / (ART.width - OVERSCAN * 2),
		size.height / (ART.height - OVERSCAN * 2),
	);
	const width = ART.width * scale;
	const legAt = (x: number): ViewStyle => ({
		position: "absolute",
		left: x * scale,
		top: LEG.y * scale,
		width: LEG.width * scale,
		height: LEG.height * scale,
		transformOrigin: LEG_ORIGIN,
	});
	return {
		scale,
		box: {
			position: "absolute",
			width,
			height: ART.height * scale,
			left: (size.width - width) / 2,
			top: -OVERSCAN * scale,
		},
		legs: { left: legAt(LEFT_X), right: legAt(LEG.x) },
	};
};

// Pés correndo na esteira, vistos de cima (o ângulo de quem está correndo),
// sobre a arte do dono do app: tela da corrida e arte de compartilhar/postar.
export const TreadmillScene: React.FC<ITreadmillSceneProps> = ({
	isRunning = false,
	display,
	size,
	style,
}) => {
	const uid = useSvgId("tm");
	const measured = useLayoutSize();
	const area = size ?? measured.size;
	const cover = area ? coverOf(area) : null;
	const stride = useTreadmillStride(cover?.scale ?? 1, isRunning);

	return (
		<View
			style={[{ overflow: "hidden" }, size, style]}
			onLayout={size ? undefined : measured.onLayout}
			pointerEvents="none"
			testID="treadmill-scene"
		>
			{cover ? (
				<View style={cover.box}>
					<Animated.View style={[LAYER, stride.beltStyle]}>
						<TreadmillBelt scale={cover.scale} />
					</Animated.View>
					<Animated.View style={[LAYER, stride.baseStyle]}>
						<TreadmillBase display={display} />
					</Animated.View>
					<Animated.View style={[LAYER, stride.shadowStyles.left]}>
						<TreadmillShadow uid={uid} side="left" />
					</Animated.View>
					<Animated.View style={[LAYER, stride.shadowStyles.right]}>
						<TreadmillShadow uid={uid} side="right" />
					</Animated.View>
					<Animated.View style={[cover.legs.left, stride.legStyles.left]}>
						<TreadmillLeg side="left" />
					</Animated.View>
					<Animated.View style={[cover.legs.right, stride.legStyles.right]}>
						<TreadmillLeg side="right" />
					</Animated.View>
				</View>
			) : null}
		</View>
	);
};
