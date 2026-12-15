import React from "react";
import { Image, View } from "react-native";

import { TREADMILL_VB as VB, TreadmillScene } from "@/components/shared/TreadmillScene";

import { TREADMILL_SEAL } from "./sealArt";

interface ITreadmillThumbProps {
	// Lado do quadradinho
	size: number;
	// Tem a foto do painel: o selo pequeno no canto
	isProven: boolean;
}

// O selo ocupa 40% do quadradinho, no canto de cima
const SEAL = 0.4;
const SEAL_OUT = 0.04;

// Miniatura da corrida na esteira (Histórico e Perfil): a parte de baixo do
// desenho, com os pés na lona, e o selo quando foi comprovada
export const TreadmillThumb: React.FC<ITreadmillThumbProps> = ({ size, isProven }) => {
	const height = (size * VB.height) / VB.width;

	return (
		<View
			style={{ width: size, height: size, overflow: "hidden" }}
			pointerEvents="none"
			testID="treadmill-thumb"
		>
			<TreadmillScene
				size={{ width: size, height }}
				style={{ position: "absolute", left: 0, top: size - height }}
			/>
			{isProven ? (
				<Image
					source={TREADMILL_SEAL}
					style={{
						position: "absolute",
						left: -size * SEAL_OUT,
						top: -size * SEAL_OUT,
						width: size * SEAL,
						height: size * SEAL,
					}}
					resizeMode="contain"
				/>
			) : null}
		</View>
	);
};
