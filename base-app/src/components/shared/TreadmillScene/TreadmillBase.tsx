import React from "react";
import { Image, View } from "react-native";

import { TREADMILL_ART_IMAGES as IMAGES } from "./art";
import { TreadmillDisplay } from "./TreadmillDisplay";
import { ITreadmillDisplay } from "./types";

interface ITreadmillBaseProps {
	display?: ITreadmillDisplay;
}

const FILL = { position: "absolute", top: 0, left: 0, width: "100%", height: "100%" } as const;

// Parte parada da esteira (arte do dono do app, com o vão da lona) e os
// números acesos na tela do painel
export const TreadmillBase: React.FC<ITreadmillBaseProps> = ({ display }) => (
	<View style={FILL}>
		<Image source={IMAGES.base} style={FILL} resizeMode="stretch" />
		<View style={FILL}>
			<TreadmillDisplay display={display} />
		</View>
	</View>
);
