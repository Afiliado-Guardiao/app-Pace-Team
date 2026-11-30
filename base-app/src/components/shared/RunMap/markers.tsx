import React from "react";
import { Image, ImageSourcePropType, Text, View } from "react-native";

import { BuddyFace, IBuddyFaceLook } from "@/components/buddy";
import { Avatar } from "@/components/pace";
import { useTheme } from "@/theme";

import { createRunMapStyles } from "./styles";

// Marcadores do mapa (.pt-start, .pt-end, .pt-me, .pt-friend, .pt-region)

export const StartPin: React.FC = () => {
	const { theme } = useTheme();
	return <View style={createRunMapStyles(theme).startPin} />;
};

export const EndPin: React.FC = () => {
	const { theme } = useTheme();
	return <View style={createRunMapStyles(theme).endPin} />;
};

export const MePin: React.FC = () => {
	const { theme } = useTheme();
	const styles = createRunMapStyles(theme);
	return (
		<View style={styles.meHalo}>
			<View style={styles.meDot} />
		</View>
	);
};

interface IFriendPinProps {
	image?: ImageSourcePropType;
	// O próprio atleta: o Bud dele no lugar da foto
	look?: IBuddyFaceLook | null;
	name: string;
	label: string;
}

// Colega no mapa: foto do perfil (ou as iniciais, sem foto) e o rótulo; o
// atleta aparece com o Bud dele
export const FriendPin: React.FC<IFriendPinProps> = ({ image, look, name, label }) => {
	const { theme } = useTheme();
	const styles = createRunMapStyles(theme);
	const size = styles.friendPhoto.width as number;
	const photo = image ? (
		<Image source={image} style={styles.friendPhoto} />
	) : (
		<Avatar name={name} size={size} ring />
	);
	return (
		<View style={styles.friend}>
			{look ? <BuddyFace look={look} size={size} style={styles.friendPhoto} /> : photo}
			<View style={styles.friendLabel}>
				<Text style={styles.friendText}>{label}</Text>
			</View>
		</View>
	);
};

export const RegionLabel: React.FC<{ count: string; label: string }> = ({ count, label }) => {
	const { theme } = useTheme();
	const styles = createRunMapStyles(theme);
	return (
		<View style={styles.region}>
			<Text style={styles.regionCount}>{count}</Text>
			<Text style={styles.regionText}>{label}</Text>
		</View>
	);
};
