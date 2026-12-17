import { useMemo, useRef } from "react";
import { GestureResponderEvent, PanResponder, PanResponderInstance } from "react-native";

import { clampZoom, ICamera, panCamera } from "./mercator";

interface ITileGesturesInput {
	enabled: boolean;
	setCamera: (update: (cam: ICamera) => ICamera) => void;
	onUserMove?: () => void;
}

interface ITouchState {
	x: number;
	y: number;
	dist: number;
	count: number;
}

const readTouches = (e: GestureResponderEvent): ITouchState => {
	const t = e.nativeEvent.touches;
	if (t.length === 0) return { x: 0, y: 0, dist: 0, count: 0 };
	const a = t[0];
	const b = t.length > 1 ? t[1] : undefined;
	if (!b) return { x: a.pageX, y: a.pageY, dist: 0, count: 1 };
	return {
		x: (a.pageX + b.pageX) / 2,
		y: (a.pageY + b.pageY) / 2,
		dist: Math.hypot(a.pageX - b.pageX, a.pageY - b.pageY),
		count: 2,
	};
};

// Arrastar com um dedo move o mapa; pinça com dois dedos dá zoom.
export const useTileGestures = ({
	enabled,
	setCamera,
	onUserMove,
}: ITileGesturesInput): PanResponderInstance["panHandlers"] => {
	const last = useRef<ITouchState | null>(null);
	const moveCb = useRef(onUserMove);
	moveCb.current = onUserMove;

	return useMemo(() => {
		const step = (e: GestureResponderEvent): void => {
			const now = readTouches(e);
			const prev = last.current;
			last.current = now;
			if (!prev || prev.count !== now.count || now.count === 0) return;
			const dx = now.x - prev.x;
			const dy = now.y - prev.y;
			const ratio = now.count === 2 && prev.dist > 0 ? now.dist / prev.dist : 1;
			setCamera((cam) => {
				const moved = panCamera(cam, dx, dy);
				return { ...moved, zoom: clampZoom(moved.zoom + Math.log2(ratio)) };
			});
		};
		return PanResponder.create({
			onStartShouldSetPanResponder: () => enabled,
			onMoveShouldSetPanResponder: () => enabled,
			onPanResponderGrant: (e) => {
				last.current = readTouches(e);
				moveCb.current?.();
			},
			onPanResponderMove: step,
			onPanResponderRelease: () => {
				last.current = null;
			},
			onPanResponderTerminate: () => {
				last.current = null;
			},
		}).panHandlers;
	}, [enabled, setCamera]);
};
