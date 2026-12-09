import React from "react";
import { Text, View } from "react-native";

import { useSafeAreaInsets } from "react-native-safe-area-context";

import {
	Button,
	Chip,
	FloatingToast,
	GlassPill,
	GradientLayers,
	Highlight,
	IconButton,
	useLayoutSize,
} from "@/components/pace";
import { GpsDot } from "@/components/shared/GpsDot";
import { LanguageFlag } from "@/components/shared/LanguageFlag";
import { RunMap } from "@/components/shared/RunMap";
import { TreadmillScene } from "@/components/shared/TreadmillScene";
import { useTheme } from "@/theme";
import { ROUTE_CENTER } from "@/lib/run";
import { IS_PREVIEW } from "@/constants/preview";

import { GoalEditor } from "./components/GoalEditor";
import { OnlineCard } from "./components/OnlineCard";
import { StartButton } from "./components/StartButton";
import { RUN_COPY, RUN_MODES } from "./constants";
import { useRunCrew } from "./hooks/useRunCrew";
import { useRunSetup } from "./hooks/useRunSetup";
import { useTeamGameEntry } from "./hooks/useTeamGameEntry";
import { createRunSetupStyles } from "./styles";

const gpsLabel = (setup: { isTreadmill: boolean; gps: string; accuracy: number }): string => {
	if (setup.isTreadmill) return RUN_COPY.treadmillPill;
	if (setup.gps === "ready") return `${RUN_COPY.gpsReady}${String(setup.accuracy)} m`;
	return setup.gps === "denied" ? RUN_COPY.gpsDenied : RUN_COPY.gpsSearching;
};

const subtitleOf = (isTreadmill: boolean, isTeam: boolean, solo: string): string => {
	if (isTreadmill) return RUN_COPY.subtitleTreadmill;
	return isTeam ? RUN_COPY.subtitleTeam : solo;
};

// 06a Preparar corrida: mapa com a sua posição, modo, meta e INICIAR.
// Esteira: sem GPS (passos do iPhone + distância do painel).
export const RunSetupScreen: React.FC = () => {
	const { theme } = useTheme();
	const insets = useSafeAreaInsets();
	const { size, onLayout } = useLayoutSize();
	const setup = useRunSetup();
	const crew = useRunCrew();
	const teamGame = useTeamGameEntry();
	const styles = createRunSetupStyles(theme, insets);
	const isTeam = setup.mode === "team";
	// Antes do GPS responder: sem ponto no mapa (a prévia usa a rota de exemplo)
	const me = setup.position ?? (IS_PREVIEW ? ROUTE_CENTER : null);
	const friends = isTeam && me ? crew.friendsAround(me) : [];
	const gpsText = gpsLabel(setup);
	const subtitle = subtitleOf(setup.isTreadmill, isTeam, crew.subtitleSolo);

	return (
		<View style={styles.root} onLayout={onLayout}>
			<View style={styles.map}>
				{/* Esteira: o desenho da esteira no lugar do mapa */}
				{setup.isTreadmill ? (
					<TreadmillScene style={styles.map} />
				) : (
					<RunMap
						route={[]}
						me={me}
						showRoute={false}
						showMe={Boolean(me)}
						interactive
						friends={friends}
					/>
				)}
			</View>
			{size ? (
				<>
					<View style={styles.topScrim} pointerEvents="none">
						<GradientLayers
							layers={theme.pace.gradients.scrimTop}
							width={size.width}
							height={140}
						/>
					</View>
					<View style={styles.fade} pointerEvents="none">
						<GradientLayers
							layers={theme.pace.gradients.scrimBottom}
							width={size.width}
							height={160}
						/>
					</View>
				</>
			) : null}
			<View style={styles.topBar}>
				<GlassPill>
					<GpsDot ok={setup.isTreadmill || setup.gps === "ready"} />
					{gpsText}
				</GlassPill>
				<View style={styles.topActions}>
					<LanguageFlag />
					{setup.isTreadmill ? null : (
						<IconButton icon="map" label={RUN_COPY.map} onPress={setup.openMap} />
					)}
				</View>
			</View>
			<View style={styles.bottom}>
				<View>
					<Text style={styles.title}>
						{RUN_COPY.titleStart} <Highlight>{RUN_COPY.titleHighlight}</Highlight>
					</Text>
					<Text style={styles.subtitle}>{subtitle}</Text>
				</View>
				<View style={styles.modes}>
					{RUN_MODES.map((item) => (
						<Chip
							key={item.mode}
							size="sm"
							icon={item.icon}
							selected={!setup.isTreadmill && setup.mode === item.mode}
							onPress={() => {
								setup.setMode(item.mode);
							}}
							style={styles.mode}
						>
							{item.label}
						</Chip>
					))}
					<Chip
						size="sm"
						icon="footprints"
						selected={setup.isTreadmill}
						onPress={() => {
							setup.setPlace("treadmill");
						}}
						style={styles.mode}
					>
						{RUN_COPY.treadmill}
					</Chip>
				</View>
				{isTeam ? (
					<OnlineCard
						mates={crew.mates}
						title={crew.onlineTitle}
						sub={crew.onlineSub}
						isReady={crew.hasOnline}
					/>
				) : null}
				{isTeam ? (
					<Button
						variant={teamGame.isLive ? "primary" : "glass"}
						size="sm"
						icon="disc-3"
						onPress={teamGame.open}
						testID="run-team-game"
						accessibilityLabel={teamGame.label}
					>
						{teamGame.label}
					</Button>
				) : null}
				<GoalEditor goal={setup.goal} onChange={setup.setGoal} />
				<View style={styles.startRow}>
					<StartButton
						enabled={setup.isTreadmill || setup.gps !== "searching"}
						onPress={setup.handleStart}
					/>
				</View>
			</View>
			<FloatingToast toast={setup.toast} />
		</View>
	);
};
