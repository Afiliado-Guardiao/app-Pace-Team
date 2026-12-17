import React from "react";
import { Platform } from "react-native";

import { Button } from "@/components/pace";

import { PROFILE_COPY } from "../../constants";

interface IWatchButtonProps {
	onPress: () => void;
}

// Relógio: Apple Saúde no iPhone, Health Connect no Android
const IS_ANDROID = Platform.OS === "android";

export const WatchButton: React.FC<IWatchButtonProps> = ({ onPress }) => (
	<Button fullWidth variant="glass" icon="watch" onPress={onPress} testID="profile-open-watch">
		{IS_ANDROID ? PROFILE_COPY.watchAndroid : PROFILE_COPY.watch}
	</Button>
);
