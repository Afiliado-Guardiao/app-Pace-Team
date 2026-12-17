import { useMemo } from "react";
import { LayoutChangeEvent, PanResponderInstance } from "react-native";

import { useLayoutSize } from "@/components/pace";

import { ILatLng, IRunMapProps } from "../types";

import { ICamera, ISize } from "./mercator";
import { ILineSpec } from "./TileOverlay";
import { useTileCamera } from "./useTileCamera";
import { useTileGestures } from "./useTileGestures";

interface ILineColors {
	route: string;
	halo: string;
	leader: string;
	crew: string;
	routeWidth: number;
	haloWidth: number;
}

interface IUseTileMapReturn {
	size: ISize | null;
	onLayout: (e: LayoutChangeEvent) => void;
	camera: ICamera;
	panHandlers: PanResponderInstance["panHandlers"];
	lines: ILineSpec[];
	start: ILatLng | null;
	end: ILatLng | null;
	mePosition: ILatLng | null;
}

// Tudo o que o mapa do Android precisa: tamanho, câmera, gestos, as linhas e
// onde ficam o início, o fim e o atleta.
export const useTileMap = (props: IRunMapProps, colors: ILineColors): IUseTileMapReturn => {
	const { route, progress = 1, showRoute = true, me, trails, friends, leaderTrail } = props;
	const { follow = false, followPaused = false, interactive = true } = props;
	const { size, onLayout } = useLayoutSize();
	const count = Math.max(1, Math.round(route.length * Math.min(1, Math.max(0, progress))));
	const drawn = useMemo(() => route.slice(0, count), [route, count]);
	const tip = drawn.at(-1) ?? null;
	const fitPoints = useMemo(
		() => [...route, ...(trails ?? []).flat(), ...(friends ?? []).map((f) => f.position)],
		[route, trails, friends],
	);
	const target = (follow ? (me ?? tip) : me) ?? null;
	const { camera, setCamera } = useTileCamera({
		size,
		fitPoints,
		target,
		me: me ?? null,
		follow,
		followPaused,
		recenter: props.recenter,
	});
	const panHandlers = useTileGestures({
		enabled: interactive,
		setCamera,
		onUserMove: props.onUserMove,
	});
	const hasRoute = showRoute && drawn.length > 1;
	const lines: ILineSpec[] = [
		...(trails ?? []).map((t, i) => ({
			key: `trail-${String(i)}`,
			points: t,
			color: colors.crew,
			width: colors.routeWidth - 1,
		})),
		{ key: "leader", points: leaderTrail, color: colors.leader, width: colors.routeWidth },
		{ key: "halo", points: hasRoute ? route : null, color: colors.halo, width: colors.haloWidth },
		{
			key: "route",
			points: hasRoute ? drawn : null,
			color: colors.route,
			width: colors.routeWidth,
		},
	];
	return {
		size,
		onLayout,
		camera,
		panHandlers,
		lines,
		start: showRoute ? (route.at(0) ?? null) : null,
		end: route.at(-1) ?? null,
		mePosition: me ?? tip,
	};
};
