import React from "react";

import Svg, { Defs, Ellipse, RadialGradient, Stop } from "react-native-svg";

import { MIRROR_X, TREADMILL_ART as ART,TREADMILL_INK as INK } from "./constants";

interface ITreadmillShadowProps {
	uid: string;
	side: "left" | "right";
}

// Centro do tênis direito na arte, um pouco para fora (a luz vem do meio)
const FOOT_X = 436;
const FOOT_Y = 1010;

// Sombra macia do tênis na lona (anda com o pé e some quando ele sobe)
export const TreadmillShadow: React.FC<ITreadmillShadowProps> = ({ uid, side }) => {
	const id = `${uid}-shadow-${side}`;
	const cx = side === "right" ? FOOT_X : 2 * MIRROR_X - FOOT_X;
	return (
		<Svg width="100%" height="100%" viewBox={`0 0 ${String(ART.width)} ${String(ART.height)}`}>
			<Defs>
				<RadialGradient id={id} cx="0.5" cy="0.5" r="0.5">
					<Stop offset={0} stopColor={INK.shade} stopOpacity={0.55} />
					<Stop offset={0.6} stopColor={INK.shade} stopOpacity={0.3} />
					<Stop offset={1} stopColor={INK.shade} stopOpacity={0} />
				</RadialGradient>
			</Defs>
			<Ellipse cx={cx} cy={FOOT_Y} rx={62} ry={130} fill={`url(#${id})`} />
		</Svg>
	);
};
