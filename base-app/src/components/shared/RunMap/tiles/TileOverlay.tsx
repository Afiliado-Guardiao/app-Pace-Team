import React from "react";

import Svg, { Circle, Polyline } from "react-native-svg";

import { ILatLng, IMapRegionBubble } from "../types";

import { ICamera, ISize, toScreen } from "./mercator";

interface ILineSpec {
	key: string;
	points: readonly ILatLng[] | null | undefined;
	color: string;
	width: number;
}

interface ITileOverlayProps {
	camera: ICamera;
	size: ISize;
	lines: readonly ILineSpec[];
	regions?: readonly IMapRegionBubble[];
	regionStroke: string;
	regionFill: string;
}

// Metros por px no zoom e latitude da câmera (para o raio das regiões)
const metersPerPx = (cam: ICamera): number =>
	(156543.03392 * Math.cos((cam.center[0] * Math.PI) / 180)) / 2 ** cam.zoom;

const toPoints = (pts: readonly ILatLng[], cam: ICamera, size: ISize): string =>
	pts
		.map((p) => {
			const s = toScreen(p, cam, size);
			return `${s.x.toFixed(1)},${s.y.toFixed(1)}`;
		})
		.join(" ");

// Rotas (colegas, quem vai na frente, halo e a rota laranja) e as regiões,
// desenhadas por cima dos quadradinhos do mapa
export const TileOverlay: React.FC<ITileOverlayProps> = ({
	camera,
	size,
	lines,
	regions,
	regionStroke,
	regionFill,
}) => (
	<Svg width={size.width} height={size.height} style={{ position: "absolute", left: 0, top: 0 }}>
		{regions?.map((r, i) => {
			const c = toScreen(r.center, camera, size);
			return (
				<Circle
					key={`region-${String(i)}`}
					cx={c.x}
					cy={c.y}
					r={r.radius / metersPerPx(camera)}
					stroke={regionStroke}
					strokeWidth={1}
					fill={regionFill}
				/>
			);
		})}
		{lines.map((l) =>
			l.points && l.points.length > 1 ? (
				<Polyline
					key={l.key}
					points={toPoints(l.points, camera, size)}
					stroke={l.color}
					strokeWidth={l.width}
					strokeLinecap="round"
					strokeLinejoin="round"
					fill="none"
				/>
			) : null,
		)}
	</Svg>
);

export type { ILineSpec };
