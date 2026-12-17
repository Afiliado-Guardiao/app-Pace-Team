import React from "react";
import { KeyboardAvoidingView, ScrollView, View } from "react-native";

import { useSafeAreaInsets } from "react-native-safe-area-context";

import { TopBar } from "@/components/pace";
import { TreadmillScene } from "@/components/shared/TreadmillScene";
import { useTheme } from "@/theme";

import { TreadmillConfirm } from "./components/TreadmillConfirm";
import { TreadmillLive } from "./components/TreadmillLive";
import { TREADMILL_COPY as C } from "./constants";
import { useRunTreadmill } from "./hooks/useRunTreadmill";
import { useTreadmillBack } from "./hooks/useTreadmillBack";
import { useTreadmillDisplay } from "./hooks/useTreadmillDisplay";
import { createTreadmillStyles } from "./styles";

// Corrida na esteira: sem GPS. Cronômetro e passos do iPhone; no fim, a
// distância do painel e a foto (selo Comprovada).
export const RunTreadmillScreen: React.FC = () => {
	const { theme } = useTheme();
	const insets = useSafeAreaInsets();
	const run = useRunTreadmill();
	const display = useTreadmillDisplay(run);
	const handleBack = useTreadmillBack(run);
	const styles = createTreadmillStyles(theme, insets);

	return (
		<View style={styles.root}>
			{/* Pés correndo na esteira; tempo, pace e km na tela do painel */}
			{run.phase === "live" ? (
				<TreadmillScene isRunning={!run.isPaused} display={display} style={styles.scene} />
			) : null}
			<TopBar title={C.title} onBack={handleBack} />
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
