import React from "react";

import Svg, { G, Text as SvgText } from "react-native-svg";

import { useTheme } from "@/theme";

import { SCREEN, TREADMILL_ART as ART,TREADMILL_INK as INK } from "./constants";
import { at } from "./geometry";
import { ITreadmillDisplay } from "./types";

interface ITreadmillDisplayProps {
	display?: ITreadmillDisplay;
}

const IDLE: ITreadmillDisplay = { caption: "PACE TEAM", main: "00:00", cells: [] };

interface IGlowTextProps {
	x: number;
	y: number;
	size: number;
	spacing?: number;
	opacity?: number;
	children: string;
}

// Número aceso da tela: um halo largo e fraco por baixo e o texto por cima
const GlowText: React.FC<IGlowTextProps> = ({ x, y, size, spacing = 0, opacity = 1, children }) => {
	const { theme } = useTheme();
	const font = theme.pace.typography.numericFonts.bold;
	return (
		<G transform={at(x, y)} opacity={opacity}>
			<SvgText
				fontSize={size}
				fontFamily={font}
				letterSpacing={spacing}
				textAnchor="middle"
				fill={INK.lcdGlow}
				fillOpacity={0}
				stroke={INK.lcdGlow}
				strokeOpacity={0.14}
				strokeWidth={size * 0.16}
			>
				{children}
			</SvgText>
			<SvgText
				fontSize={size}
				fontFamily={font}
				letterSpacing={spacing}
				textAnchor="middle"
				fill={INK.lcdGlow}
			>
				{children}
			</SvgText>
		</G>
	);
};

// Tela do painel da arte: tempo grande e os números da corrida, em laranja
// aceso (a linha divisória já vem desenhada na arte)
export const TreadmillDisplay: React.FC<ITreadmillDisplayProps> = ({ display = IDLE }) => {
	const { theme } = useTheme();
	const font = theme.pace.typography.numericFonts.bold;
	const ghost = display.main.replace(/\d/g, "8");

	return (
		<Svg width="100%" height="100%" viewBox={`0 0 ${String(ART.width)} ${String(ART.height)}`}>
			<GlowText x={SCREEN.cx} y={SCREEN.caption} size={17} spacing={3} opacity={0.85}>
				{display.caption.toUpperCase()}
			</GlowText>
			<SvgText
				transform={at(SCREEN.cx, SCREEN.main)}
				fontSize={68}
				fontFamily={font}
				textAnchor="middle"
				fill={INK.lcdGlow}
				fillOpacity={0.07}
			>
				{ghost}
			</SvgText>
			<GlowText x={SCREEN.cx} y={SCREEN.main} size={68}>
				{display.main}
			</GlowText>
			{display.cells.map((cell, i) => (
				<G key={cell.label}>
					<GlowText x={SCREEN.cells[i] ?? SCREEN.cx} y={SCREEN.value} size={25}>
						{cell.value}
					</GlowText>
					<GlowText
						x={SCREEN.cells[i] ?? SCREEN.cx}
						y={SCREEN.label}
						size={14}
						spacing={1.5}
						opacity={0.8}
					>
						{cell.label.toUpperCase()}
					</GlowText>
				</G>
			))}
		</Svg>
	);
};
