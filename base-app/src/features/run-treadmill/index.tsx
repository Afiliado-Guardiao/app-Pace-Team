import React from "react";
import { KeyboardAvoidingView, ScrollView, View } from "react-native";

import { useSafeAreaInsets } from "react-native-safe-area-context";

import { TopBar } from "@/components/pace";
import { useTheme } from "@/theme";

import { TreadmillConfirm } from "./components/TreadmillConfirm";
import { TreadmillLive } from "./components/TreadmillLive";
import { TREADMILL_COPY as C } from "./constants";
import { useRunTreadmill } from "./hooks/useRunTreadmill";
import { createTreadmillStyles } from "./styles";

// Corrida na esteira: sem GPS. Cronômetro e passos do iPhone; no fim, a
// distância do painel e a foto (selo Comprovada).
export const RunTreadmillScreen: React.FC = () => {
	const { theme } = useTheme();
	const insets = useSafeAreaInsets();
	const run = useRunTreadmill();
	const styles = createTreadmillStyles(theme, insets);

	return (
		<View style={styles.root}>
			<TopBar title={C.title} />
			{run.phase === "live" ? (
				<TreadmillLive run={run} styles={styles} />
			) : (
				<KeyboardAvoidingView behavior="padding" style={styles.live}>
					<ScrollView keyboardShouldPersistTaps="handled">
						<TreadmillConfirm
							estimatedKm={run.estimatedKm}
							onBack={run.backToRun}
							styles={styles}
						/>
					</ScrollView>
				</KeyboardAvoidingView>
			)}
		</View>
	);
};
