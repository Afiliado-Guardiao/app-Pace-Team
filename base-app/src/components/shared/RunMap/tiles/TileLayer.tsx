import React from "react";
import { Image, View } from "react-native";

import { TILE_HEADERS, TILE_URL } from "./constants";
import { ICamera, ISize, MAX_ZOOM, project, TILE } from "./mercator";

interface ITileLayerProps {
	camera: ICamera;
	size: ISize;
}

interface ITileSpot {
	key: string;
	uri: string;
	left: number;
	top: number;
	side: number;
}

// Quais quadradinhos cobrem a tela (no zoom inteiro, esticados até o zoom atual)
export const tilesFor = (camera: ICamera, size: ISize): ITileSpot[] => {
	const z = Math.min(MAX_ZOOM, Math.floor(camera.zoom));
	const scale = 2 ** (camera.zoom - z);
	const side = TILE * scale;
	const c = project(camera.center, z);
	const left = c.x - size.width / 2 / scale;
	const top = c.y - size.height / 2 / scale;
	const n = 2 ** z;
	const x0 = Math.floor(left / TILE);
	const y0 = Math.max(0, Math.floor(top / TILE));
	const x1 = Math.floor((left + size.width / scale) / TILE);
	const y1 = Math.min(n - 1, Math.floor((top + size.height / scale) / TILE));
	const spots: ITileSpot[] = [];
	for (let ty = y0; ty <= y1; ty++) {
		for (let tx = x0; tx <= x1; tx++) {
			const wx = ((tx % n) + n) % n;
			spots.push({
				key: `${String(z)}-${String(tx)}-${String(ty)}`,
				uri: TILE_URL(z, wx, ty),
				left: (tx * TILE - left) * scale,
				top: (ty * TILE - top) * scale,
				side,
			});
		}
	}
	return spots;
};

// O fundo do mapa: as imagens do OpenStreetMap lado a lado
export const TileLayer: React.FC<ITileLayerProps> = ({ camera, size }) => (
	<View style={{ position: "absolute", left: 0, top: 0, width: size.width, height: size.height }}>
		{tilesFor(camera, size).map((t) => (
			<Image
				key={t.key}
				source={{ uri: t.uri, headers: TILE_HEADERS }}
				fadeDuration={0}
				style={{
					position: "absolute",
					left: t.left,
					top: t.top,
					width: t.side + 0.5,
					height: t.side + 0.5,
				}}
			/>
		))}
	</View>
);
