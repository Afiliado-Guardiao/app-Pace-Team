import React from "react";
import { View } from "react-native";

import { ILatLng } from "../types";

import { ICamera, ISize, toScreen } from "./mercator";

interface ITilePinProps {
	at: ILatLng | null;
	camera: ICamera;
	size: ISize;
	// Onde o ponto do mapa cai no marcador (0 = topo, 0.5 = meio)
	anchorY?: number;
	children: React.ReactNode;
}

const HALF = 0.5;

// Um marcador (início, fim, atleta, colega, região) preso a um ponto do mapa
export const TilePin: React.FC<ITilePinProps> = ({
	at,
	camera,
	size,
	anchorY = HALF,
	children,
}) => {
	if (!at) return null;
	const p = toScreen(at, camera, size);
	return (
		<View
			pointerEvents="none"
			style={{
				position: "absolute",
				left: p.x,
				top: p.y,
				transform: [
					{ translateX: "-50%" },
					{ translateY: `${String(-anchorY * 100)}%` as `${number}%` },
				],
			}}
		>
			{children}
		</View>
	);
};
