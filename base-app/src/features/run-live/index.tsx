import React from "react";
import { Image, Text, View } from "react-native";

import { useSafeAreaInsets } from "react-native-safe-area-context";

import {
	AvatarStack,
	Button,
	GlassSurface,
	GradientLayers,
	Highlight,
	Icon,
	IconButton,
	TopBar,
	useLayoutSize,
} from "@/components/pace";
import { GpsDot } from "@/components/shared/GpsDot";
import { RunMap } from "@/components/shared/RunMap";
import { useTheme } from "@/theme";
import { distanceParts, formatDuration, formatPace, formatSpeed } from "@/lib/pace";

import { FinishSheet } from "./components/FinishSheet";
import { MetricPill } from "./components/MetricPill";
import { RUN_LIVE_COPY } from "./constants";
import { useLiveCamera } from "./hooks/useLiveCamera";
import { useLiveCrew } from "./hooks/useLiveCrew";
import { useRunLive } from "./hooks/useRunLive";
import { createRunLiveStyles, SCRIM_BOTTOM, SCRIM_TOP } from "./styles";

// 06b Corrida ao vivo: rota no mapa, tempo, distância, ritmo e controles.
export const RunLiveScreen: React.FC = () => {
	const { theme } = useTheme();
	const insets = useSafeAreaInsets();
	const { size, onLayout } = useLayoutSize();
	const live = useRunLive();
	const crew = useLiveCrew(live.isTeam);
	const camera = useLiveCamera();
	const styles = createRunLiveStyles(theme, insets);
	const pace = formatPace(live.km > 0 ? live.seconds / live.km : 0);
	// Abaixo de 1 km em metros ("620 m"), para não confundir com 62 km
	const distance = distanceParts(live.km);

	return (
		<View style={styles.root} onLayout={onLayout}>
			<RunMap
				route={live.route}
				me={live.me}
				meImage={live.meImage}
				meLook={live.meLook}
				friends={live.friends}
				leaderTrail={live.leaderTrail}
				showMe
				interactive
				follow
				followPaused={camera.isPaused}
				onUserMove={camera.handleMove}
				recenter={camera.recenter}
			/>
			{size ? (
				<>
					<View style={styles.topScrim} pointerEvents="none">
						<GradientLayers
							layers={theme.pace.gradients.scrimTop}
							width={size.width}
							height={SCRIM_TOP}
						/>
					</View>
					<View style={styles.bottomScrim} pointerEvents="none">
						<GradientLayers
							layers={theme.pace.gradients.scrimBottom}
							width={size.width}
							height={SCRIM_BOTTOM}
						/>
					</View>
				</>
			) : null}
			<View style={styles.top} pointerEvents="box-none">
				<TopBar
					title={
						<View style={styles.titlePill}>
							<GpsDot ok />
							<Text style={styles.titlePillText}>
								{live.isTeam ? RUN_LIVE_COPY.team : RUN_LIVE_COPY.solo}
							</Text>
						</View>
					}
					onBack={live.goBack}
					right={{ icon: "map", label: RUN_LIVE_COPY.map, onPress: live.openMap }}
				/>
				<Text style={styles.title} pointerEvents="none">
					{live.isTeam ? (
						<>
							{RUN_LIVE_COPY.titleTeamStart}{" "}
							<Highlight>{RUN_LIVE_COPY.titleTeamHighlight}</Highlight>
						</>
					) : (
						RUN_LIVE_COPY.titleSolo
					)}
				</Text>
				{crew.isVisible ? (
					<View style={styles.crew} pointerEvents="none">
						{crew.photos.length > 0 ? (
							<View style={styles.photos}>
								{crew.photos.map((photo, i) => (
									<Image
										key={i}
										source={photo}
										style={[styles.photo, i > 0 ? styles.photoOverlap : null]}
									/>
								))}
							</View>
						) : (
							<AvatarStack people={crew.people} size={30} extra={crew.extra} />
						)}
						<Text style={styles.crewText}>{crew.text}</Text>
					</View>
				) : null}
			</View>
			<View style={styles.bottom} pointerEvents="box-none">
				{camera.isPaused ? (
					<IconButton
						icon="locate-fixed"
						label={RUN_LIVE_COPY.backToMe}
						onPress={camera.handleBack}
						style={styles.locate}
						testID="run-locate"
					/>
				) : null}
				<View style={styles.center} pointerEvents="none">
					<Text style={styles.time}>{formatDuration(live.seconds)}</Text>
					<Text style={styles.timeLabel}>
						{live.isPaused ? RUN_LIVE_COPY.paused : RUN_LIVE_COPY.total}
					</Text>
				</View>
				<View style={styles.distance} pointerEvents="none">
					<GlassSurface appearance={styles.pinAppearance} radius={22} style={styles.pin}>
						<Icon name="map-pin" size={18} />
					</GlassSurface>
					<Text style={styles.km}>{distance.value}</Text>
					<Text style={styles.kmLabel}>{distance.unit}</Text>
				</View>
				{live.isPaused ? (
					<View style={styles.pausedActions}>
						<Button variant="light" size="sm" icon="square" onPress={live.openConfirm}>
							{RUN_LIVE_COPY.finish}
						</Button>
						<View style={styles.pausedColumn}>
							<Button variant="glass" size="sm" icon="share-2" onPress={live.openShare}>
								{RUN_LIVE_COPY.share}
							</Button>
							<Button size="sm" icon="camera" onPress={live.openPost}>
								{RUN_LIVE_COPY.post}
							</Button>
						</View>
					</View>
				) : null}
				<View style={styles.controls}>
					<MetricPill icon="gauge" label={RUN_LIVE_COPY.pace} value={pace} />
					{live.isPaused ? (
						<IconButton
							icon="play"
							variant="accent"
							size={62}
							label={RUN_LIVE_COPY.resume}
							onPress={live.resume}
							testID="run-resume"
						/>
					) : (
						<IconButton
							icon="pause"
							size={62}
							label={RUN_LIVE_COPY.pause}
							onPress={live.pause}
							testID="run-pause"
						/>
					)}
					<MetricPill
						icon="wind"
						label={RUN_LIVE_COPY.speed}
						value={formatSpeed(live.km, live.seconds)}
					/>
				</View>
			</View>
			<FinishSheet
				open={live.isConfirmOpen}
				km={live.km}
				seconds={live.seconds}
				onClose={live.closeConfirm}
				onFinish={live.handleFinish}
				onResume={live.resume}
			/>
		</View>
	);
};
