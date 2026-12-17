import { ILatLng } from "../types";

// Matemática do mapa em quadradinhos (Web Mercator, o mesmo do OpenStreetMap):
// cada zoom z tem 2^z × 2^z quadradinhos de 256 px.
export const TILE = 256;
export const MIN_ZOOM = 3;
export const MAX_ZOOM = 18;

export interface IPoint {
	x: number;
	y: number;
}

export interface ICamera {
	center: ILatLng;
	zoom: number;
}

const clampLat = (lat: number): number => Math.max(-85, Math.min(85, lat));
export const clampZoom = (z: number): number => Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, z));

// Posição no "mundo" (em px) no zoom dado
export const project = ([lat, lng]: ILatLng, zoom: number): IPoint => {
	const scale = TILE * 2 ** zoom;
	const sin = Math.sin((clampLat(lat) * Math.PI) / 180);
	return {
		x: ((lng + 180) / 360) * scale,
		y: (0.5 - Math.log((1 + sin) / (1 - sin)) / (4 * Math.PI)) * scale,
	};
};

export const unproject = ({ x, y }: IPoint, zoom: number): ILatLng => {
	const scale = TILE * 2 ** zoom;
	const lng = (x / scale) * 360 - 180;
	const n = Math.PI - (2 * Math.PI * y) / scale;
	const lat = (180 / Math.PI) * Math.atan(0.5 * (Math.exp(n) - Math.exp(-n)));
	return [lat, lng];
};

export interface ISize {
	width: number;
	height: number;
}

// Ponto na tela (px dentro do mapa) para a câmera atual
export const toScreen = (p: ILatLng, cam: ICamera, size: ISize): IPoint => {
	const c = project(cam.center, cam.zoom);
	const q = project(p, cam.zoom);
	return { x: q.x - c.x + size.width / 2, y: q.y - c.y + size.height / 2 };
};

// Enquadra todos os pontos com uma margem (como o fitToCoordinates)
export const fitCamera = (
	points: readonly ILatLng[],
	size: ISize,
	edge: number,
): ICamera | null => {
	if (points.length === 0 || size.width <= 0 || size.height <= 0) return null;
	const lats = points.map((p) => p[0]);
	const lngs = points.map((p) => p[1]);
	const ne: ILatLng = [Math.max(...lats), Math.max(...lngs)];
	const sw: ILatLng = [Math.min(...lats), Math.min(...lngs)];
	const a = project(ne, 0);
	const b = project(sw, 0);
	const w = Math.max(1e-9, Math.abs(a.x - b.x));
	const h = Math.max(1e-9, Math.abs(a.y - b.y));
	const zx = Math.log2(Math.max(1, size.width - edge * 2) / w);
	const zy = Math.log2(Math.max(1, size.height - edge * 2) / h);
	const zoom = clampZoom(Math.min(zx, zy, 17));
	const mid = unproject({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }, 0);
	return { center: mid, zoom };
};

// Arrastar o mapa dx/dy px: a câmera anda o contrário
export const panCamera = (cam: ICamera, dx: number, dy: number): ICamera => {
	const c = project(cam.center, cam.zoom);
	return { ...cam, center: unproject({ x: c.x - dx, y: c.y - dy }, cam.zoom) };
};
