import { useCallback, useEffect, useRef, useState } from "react";

import { ILatLng } from "../types";

import { EDGE, FALLBACK_CENTER, FALLBACK_ZOOM, FOLLOW_ZOOM } from "./constants";
import { fitCamera, ICamera, ISize } from "./mercator";

interface ITileCameraInput {
	size: ISize | null;
	// Tudo o que precisa caber no enquadramento (rota, colegas)
	fitPoints: readonly ILatLng[];
	// Quem a câmera segue (correndo) ou centraliza uma vez (parado)
	target: ILatLng | null;
	me: ILatLng | null;
	follow: boolean;
	followPaused: boolean;
	recenter?: number;
}

interface IUseTileCameraReturn {
	camera: ICamera;
	setCamera: (update: (cam: ICamera) => ICamera) => void;
}

// A "câmera" do mapa do Android: enquadra a rota, segue o atleta correndo e
// volta nele quando a pessoa toca na mira (igual ao mapa do iPhone).
export const useTileCamera = ({
	size,
	fitPoints,
	target,
	me,
	follow,
	followPaused,
	recenter,
}: ITileCameraInput): IUseTileCameraReturn => {
	const start = target ?? fitPoints.at(0) ?? FALLBACK_CENTER;
	const [camera, setState] = useState<ICamera>({
		center: start,
		zoom: follow ? FOLLOW_ZOOM : FALLBACK_ZOOM,
	});
	const hasCentered = useRef(false);
	const setCamera = useCallback((update: (cam: ICamera) => ICamera) => {
		setState(update);
	}, []);
	const width = size?.width ?? 0;
	const height = size?.height ?? 0;

	// Enquadra a rota (e de novo quando chegam os percursos dos colegas)
	useEffect(() => {
		if (follow || fitPoints.length < 2) return;
		const cam = fitCamera(fitPoints, { width, height }, EDGE);
		if (cam) setState(cam);
	}, [follow, fitPoints, width, height]);

	// Correndo: vai junto a cada posição nova (até a pessoa arrastar). Parado:
	// centraliza uma vez no atleta
	const lat = target?.[0];
	const lng = target?.[1];
	useEffect(() => {
		if (followPaused || lat === undefined || lng === undefined) return;
		if (!follow && (hasCentered.current || fitPoints.length > 1)) return;
		hasCentered.current = true;
		setState((cam) => ({ ...cam, center: [lat, lng] }));
	}, [follow, followPaused, lat, lng, fitPoints.length]);

	// Mira: volta até o atleta, bem perto
	const latestMe = useRef(me);
	latestMe.current = me;
	useEffect(() => {
		const point = latestMe.current;
		if (!recenter || !point) return;
		setState({ center: point, zoom: FOLLOW_ZOOM });
	}, [recenter]);

	return { camera, setCamera };
};
