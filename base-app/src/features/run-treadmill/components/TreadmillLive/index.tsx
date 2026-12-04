import React from "react";
import { Text, View } from "react-native";

import { Button, IconButton } from "@/components/pace";
import { formatDuration, formatKm } from "@/lib/pace";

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

// Esteira correndo: tempo grande, passos e a distância estimada pelos passos
export const TreadmillLive: React.FC<ITreadmillLiveProps> = ({ run, styles }) => (
	<View style={styles.live}>
		<View style={styles.center}>
			<Text style={styles.time}>{formatDuration(run.seconds)}</Text>
			<Text style={styles.label}>{run.isPaused ? C.paused : C.total}</Text>
		</View>
		<View style={styles.row}>
			<View>
				<Text style={styles.value}>{String(run.steps)}</Text>
				<Text style={styles.small}>{C.steps}</Text>
			</View>
			<View>
				<Text style={styles.value}>{`≈ ${formatKm(run.estimatedKm, 2)} km`}</Text>
				<Text style={styles.small}>{C.estimate}</Text>
			</View>
		</View>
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
