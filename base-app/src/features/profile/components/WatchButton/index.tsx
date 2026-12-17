import React from "react";
import { Platform } from "react-native";

import { Button } from "@/components/pace";

import { PROFILE_COPY } from "../../constants";

interface IWatchButtonProps {
	onPress: () => void;
}

// Relógio e Apple Saúde: só no iPhone (o Android não tem o app Saúde).
export const WatchButton: React.FC<IWatchButtonProps> = ({ onPress }) =>
	Platform.OS === "android" ? null : (
		<Button fullWidth variant="glass" icon="watch" onPress={onPress} testID="profile-open-watch">
			{PROFILE_COPY.watch}
		</Button>
	);
