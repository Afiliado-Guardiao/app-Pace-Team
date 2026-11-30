import React from "react";
import { StyleProp, View, ViewStyle } from "react-native";

import { useTheme } from "@/theme";
import { IBuddyAccessoryId, IBuddyColorId } from "@/lib/buddy/constants";

import { MiniBuddy } from "../MiniBuddy";

import { buddyFaceScale, createBuddyFaceStyles } from "./styles";

export interface IBuddyFaceLook {
	color: IBuddyColorId;
	accessories: readonly IBuddyAccessoryId[];
}

interface IBuddyFaceProps {
	look: IBuddyFaceLook;
	// Diâmetro do círculo (px)
	size: number;
	style?: StyleProp<ViewStyle>;
}

// Bud no lugar da foto do atleta: dentro da bolinha do percurso (mapa ao
// vivo, story e post), com a cor e os acessórios que ele está usando
export const BuddyFace: React.FC<IBuddyFaceProps> = ({ look, size, style }) => {
	const { theme } = useTheme();
	const styles = createBuddyFaceStyles(theme, size);
	return (
		<View style={[styles.disc, style]} pointerEvents="none" testID="buddy-face">
			<View style={styles.figure}>
				<MiniBuddy color={look.color} accessories={look.accessories} scale={buddyFaceScale(size)} />
			</View>
		</View>
	);
};
