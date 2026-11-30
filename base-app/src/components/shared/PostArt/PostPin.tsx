import React from "react";
import { Image, ImageSourcePropType, Text, View } from "react-native";

import { BuddyFace } from "@/components/buddy";
import { ITheme, useTheme } from "@/theme";

import type { IArtPin } from "./pins";

interface IPostPinProps {
	// Foto (ou Bud do dono), nome e onde fica a ponta (em % da arte)
	pin: IArtPin;
	cqw: number;
}

const createPostPinStyles = (
	theme: ITheme,
	{ x, y, cqw, labelAbove }: Pick<IArtPin, "x" | "y" | "labelAbove"> & { cqw: number },
) => {
	const { colors } = theme.pace;
	const size = 9 * cqw;
	const arrowHeight = 2 * cqw;
	return {
		root: {
			position: "absolute" as const,
			left: `${String(x)}%` as `${number}%`,
			top: `${String(y)}%` as `${number}%`,
			width: size,
			transform: [{ translateX: -size / 2 }, { translateY: -(size + arrowHeight - 0.4 * cqw) }],
			boxShadow: "0 3px 6px rgba(0,0,0,.4)",
		},
		disc: {
			width: size,
			height: size,
			borderRadius: size / 2,
			padding: 0.7 * cqw,
			backgroundColor: colors.ink.white,
		},
		photo: { width: "100%" as const, height: "100%" as const, borderRadius: size / 2 },
		budSize: size - 1.4 * cqw,
		initial: {
			width: "100%" as const,
			height: "100%" as const,
			borderRadius: size / 2,
			backgroundColor: colors.orange[500],
			textAlign: "center" as const,
			lineHeight: size - 1.4 * cqw,
			fontFamily: theme.pace.typography.fonts.extrabold,
			fontSize: 4 * cqw,
			color: colors.ink.white,
		},
		label: {
			position: "absolute" as const,
			top: labelAbove ? -4.4 * cqw : size + arrowHeight + 0.6 * cqw,
			left: -10 * cqw,
			right: -10 * cqw,
			textAlign: "center" as const,
			fontFamily: theme.pace.typography.fonts.bold,
			fontSize: 2.6 * cqw,
			color: colors.ink.white,
			textShadowColor: colors.navy[950],
			textShadowRadius: 4,
		},
		arrow: {
			alignSelf: "center" as const,
			marginTop: -0.4 * cqw,
			width: 0,
			height: 0,
			borderLeftWidth: 1.6 * cqw,
			borderRightWidth: 1.6 * cqw,
			borderTopWidth: arrowHeight,
			borderLeftColor: colors.transparent,
			borderRightColor: colors.transparent,
			borderTopColor: colors.ink.white,
		},
	};
};

// Sem Bud: a foto ou, sem foto, a inicial do nome
const PinPhoto: React.FC<{
	image?: ImageSourcePropType;
	name: string;
	styles: IPinPhotoStyles;
}> = ({ image, name, styles }) =>
	image ? (
		<Image source={image} style={styles.photo} />
	) : (
		<Text style={styles.initial}>{name.charAt(0).toUpperCase()}</Text>
	);

type IPinPhotoStyles = Pick<ReturnType<typeof createPostPinStyles>, "photo" | "initial">;

// Alfinete de quem correu junto, sobre o percurso da arte: o dono com o Bud
// dele (cor e acessórios), os colegas com a foto.
export const PostPin: React.FC<IPostPinProps> = ({ pin, cqw }) => {
	const { theme } = useTheme();
	const { image, name, label, look } = pin;
	const styles = createPostPinStyles(theme, {
		x: pin.x,
		y: pin.y,
		cqw,
		labelAbove: pin.labelAbove,
	});

	return (
		<View style={styles.root} pointerEvents="none">
			<View style={styles.disc}>
				{look ? (
					<BuddyFace look={look} size={styles.budSize} />
				) : (
					<PinPhoto image={image} name={name} styles={styles} />
				)}
			</View>
			<View style={styles.arrow} />
			{label ? <Text style={styles.label}>{label}</Text> : null}
		</View>
	);
};
