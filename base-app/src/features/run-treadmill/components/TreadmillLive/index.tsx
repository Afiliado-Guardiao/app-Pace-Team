import React from "react";
import { Text, View } from "react-native";

import { Button, IconButton } from "@/components/pace";

import { TREADMILL_COPY as C } from "../../constants";
import { createTreadmillStyles } from "../../styles";

interface ITreadmillLiveProps {
	run: {
		isPaused: boolean;
		seconds: number;
		steps: number;
		estimatedKm: number;
		hasMotion: boolean | null;
		pause: () => void;
		resume: () => void;
		openFinish: () => void;
	};
	styles: ReturnType<typeof createTreadmillStyles>;
}

// Esteira correndo: os números vão na tela do painel (desenho atrás); aqui
// ficam o aviso de passos e os botões, em cima dos pés
export const TreadmillLive: React.FC<ITreadmillLiveProps> = ({ run, styles }) => (
	<View style={styles.stage}>
		<View style={styles.spacerTop} />
		{run.hasMotion === false ? <Text style={styles.warn}>{C.noMotion}</Text> : null}
		<View style={styles.controls}>
			{run.isPaused ? (
				<IconButton
					icon="play"
					variant="accent"
					size={62}
					label={C.resume}
					onPress={run.resume}
					testID="treadmill-resume"
				/>
			) : (
				<IconButton
					icon="pause"
					size={62}
					label={C.pause}
					onPress={run.pause}
					testID="treadmill-pause"
				/>
			)}
			<Button
				variant="light"
				size="sm"
				icon="square"
				onPress={run.openFinish}
				testID="treadmill-finish"
				accessibilityLabel={C.finish}
			>
				{C.finish}
			</Button>
		</View>
	</View>
);
