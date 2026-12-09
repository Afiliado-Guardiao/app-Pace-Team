import { useEffect } from "react";

import {
	cancelAnimation,
	Easing,
	useAnimatedStyle,
	useReducedMotion,
	useSharedValue,
	withRepeat,
	withTiming,
} from "react-native-reanimated";

import { BELT, BELT_PER_CYCLE, STILL_PROGRESS, STRIDE } from "../constants";

type IStyle = ReturnType<typeof useAnimatedStyle>;

interface IUseTreadmillStrideReturn {
	beltStyle: IStyle;
	baseStyle: IStyle;
	legStyles: { left: IStyle; right: IStyle };
	shadowStyles: { left: IStyle; right: IStyle };
}

interface IFoot {
	// Para a frente (−) ou para trás (+), em unidades do desenho
	y: number;
	// 0 = no chão, 1 = joelho no alto (perna mais perto de quem olha)
	lift: number;
	// Quanto o tênis "encurta" (calcanhar subindo, sola virando para trás)
	fold: number;
	// Sombra na lona (1 = pé apoiado)
	shadow: number;
}

const smooth = (t: number): number => {
	"worklet";
	return t * t * (3 - 2 * t);
};

// Um pé na fase p (0–1) da passada
const footAt = (p: number): IFoot => {
	"worklet";
	const half = STRIDE.plant / 2;
	if (p < STRIDE.plantEnd) {
		// Apoiado: anda com a lona; no fim o calcanhar começa a subir
		const q = p / STRIDE.plantEnd;
		return {
			y: -half + q * STRIDE.plant,
			lift: 0,
			fold: STRIDE.push * smooth(Math.max(0, (q - 0.7) / 0.3)),
			shadow: 1,
		};
	}
	if (p < STRIDE.kickEnd) {
		// Impulso: a ponta empurra e o pé sai por baixo da tela
		const q = (p - STRIDE.plantEnd) / (STRIDE.kickEnd - STRIDE.plantEnd);
		return {
			y: half + q * q * STRIDE.kick,
			lift: 0,
			fold: STRIDE.push + (STRIDE.fold - STRIDE.push) * q,
			shadow: 1 - q,
		};
	}
	// Perna volta pela frente, dobrada, e estica para pisar
	const q = (p - STRIDE.kickEnd) / (1 - STRIDE.kickEnd);
	const ease = 1 - (1 - q) * (1 - q);
	return {
		y: half + STRIDE.kick - ease * (STRIDE.kick + STRIDE.plant),
		lift: Math.sin(q * Math.PI),
		fold: STRIDE.fold * (1 - smooth(q)),
		shadow: Math.max(0, (q - 0.6) / 0.4),
	};
};

// Corpo: desce a cada pisada (2 por volta) e balança de um lado para o outro
const bodyAt = (p: number): { x: number; y: number } => {
	"worklet";
	return {
		x: STRIDE.sway * Math.sin(p * 2 * Math.PI),
		y: (STRIDE.bob * (1 - Math.cos(p * 4 * Math.PI))) / 2,
	};
};

// Perna: gira um pouco para dentro no ar, cresce com o joelho alto e encurta
// quando o calcanhar sobe
const legOf = (p: number, side: { offset: number; dir: number }, scale: number) => {
	"worklet";
	const foot = footAt((p + side.offset) % 1);
	return {
		transform: [
			{ translateY: foot.y * scale },
			{ rotate: `${String(side.dir * STRIDE.tilt * foot.lift)}deg` },
			{ scale: 1 + STRIDE.lift * foot.lift },
			{ scaleY: 1 - foot.fold },
		],
	};
};

// Sombra: na lona, embaixo do pé; some quando ele sai do chão
const shadowOf = (p: number, offset: number, scale: number) => {
	"worklet";
	const foot = footAt((p + offset) % 1);
	const body = bodyAt(p);
	return {
		opacity: foot.shadow,
		transform: [
			{ translateX: body.x * scale },
			{ translateY: (Math.min(foot.y, STRIDE.plant) + body.y) * scale },
		],
	};
};

const LEFT = { offset: 0, dir: 1 } as const;
const RIGHT = { offset: 0.5, dir: -1 } as const;

// Passada na esteira: a lona andando, os pés alternando com sombra e o corpo
// balançando. Parada (ou "Reduzir movimento") fica numa pose com um pé
// apoiado e o outro chegando na frente.
export const useTreadmillStride = (
	scale: number,
	isRunning: boolean,
): IUseTreadmillStrideReturn => {
	const progress = useSharedValue<number>(STILL_PROGRESS);
	const reduceMotion = useReducedMotion();

	useEffect(() => {
		if (!isRunning || reduceMotion) {
			cancelAnimation(progress);
			return;
		}
		const from = progress.value % 1;
		progress.value = from;
		progress.value = withRepeat(
			withTiming(from + 1, { duration: STRIDE.cycleMs, easing: Easing.linear }),
			-1,
		);
	}, [isRunning, reduceMotion, progress]);

	const beltStyle = useAnimatedStyle(() => {
		const p = progress.value;
		const body = bodyAt(p);
		return {
			transform: [
				{ translateX: body.x * scale },
				{ translateY: (((p * BELT_PER_CYCLE) % BELT.tile) + body.y) * scale },
			],
		};
	});
	const baseStyle = useAnimatedStyle(() => {
		const body = bodyAt(progress.value);
		return { transform: [{ translateX: body.x * scale }, { translateY: body.y * scale }] };
	});
	const left = useAnimatedStyle(() => legOf(progress.value, LEFT, scale));
	const right = useAnimatedStyle(() => legOf(progress.value, RIGHT, scale));
	const leftShadow = useAnimatedStyle(() => shadowOf(progress.value, LEFT.offset, scale));
	const rightShadow = useAnimatedStyle(() => shadowOf(progress.value, RIGHT.offset, scale));

	return {
		beltStyle,
		baseStyle,
		legStyles: { left, right },
		shadowStyles: { left: leftShadow, right: rightShadow },
	};
};
