import React from "react";
import { Image, ImageStyle, View } from "react-native";

import { TREADMILL_ART_IMAGES as IMAGES } from "./art";
import { BELT, TREADMILL_ART as ART } from "./constants";

interface ITreadmillBeltProps {
	// Pixels da tela por pixel da arte
	scale: number;
}

// Texturas empilhadas: uma a mais em cima, para a lona andar e o loop voltar
// sem pular
const COUNT = Math.ceil((ART.height - BELT.top) / BELT.tile) + 2;
const TILES = Array.from({ length: COUNT }, (_, i) => i);

// Lona da esteira (fica por baixo da parte parada, que tem o vão da lona)
export const TreadmillBelt: React.FC<ITreadmillBeltProps> = ({ scale }) => {
	const tile: ImageStyle = { width: ART.width * scale, height: BELT.tile * scale };
	return (
		<View style={{ position: "absolute", left: 0, top: (BELT.top - BELT.tile) * scale }}>
			{TILES.map((i) => (
				<Image key={i} source={IMAGES.belt} style={tile} resizeMode="stretch" />
			))}
		</View>
	);
};
