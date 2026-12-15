import React from "react";
import { Text, View } from "react-native";

import { useSafeAreaInsets } from "react-native-safe-area-context";

import {
	Button,
	GradientLayers,
	ScreenScroll,
	Tooltip,
	TopBar,
	useLayoutSize,
} from "@/components/pace";
import { Confetti } from "@/components/shared/Confetti";
import { RouteCompareCard } from "@/components/shared/RouteCompareCard";
import { RunMap } from "@/components/shared/RunMap";
import { TreadmillCard } from "@/components/shared/TreadmillCard";
import { useTheme } from "@/theme";
import { formatDistance } from "@/lib/pace";
import { useReviewAfterRun } from "@/lib/review";

import { GroupRunDetail } from "./components/GroupRunDetail";
import { PointsCard } from "./components/PointsCard";
import { RunStatsCard } from "./components/RunStatsCard";
import { ShareActions } from "./components/ShareActions";
import { SplitsCard } from "./components/SplitsCard";
import { TeamMatesCard } from "./components/TeamMatesCard";
import { TreadmillProofPopup } from "./components/TreadmillProofPopup";
import { RUN_SUMMARY_COPY } from "./constants";
import { IRunSummaryVariant, useRunSummary } from "./hooks/useRunSummary";
import { useSummaryCompare } from "./hooks/useSummaryCompare";
import { useSummaryTreadmill } from "./hooks/useSummaryTreadmill";
import { createRunSummaryStyles, MAP_HEIGHT } from "./styles";

interface IRunSummaryScreenProps {
	variant: IRunSummaryVariant;
}

// 06c Corrida concluída / Detalhes da corrida (sozinho ou da equipe).
export const RunSummaryScreen: React.FC<IRunSummaryScreenProps> = ({ variant }) => {
	const { theme } = useTheme();
	const insets = useSafeAreaInsets();
	const { size, onLayout } = useLayoutSize();
	const run = useRunSummary(variant);
	// Corrida que acabou de terminar: a janelinha de avaliação da Apple
	useReviewAfterRun(variant !== "detail");
	const compare = useSummaryCompare(run);
	const tm = useSummaryTreadmill(run.isDetail, run);
	const styles = createRunSummaryStyles(theme, insets, tm.treadmill ? tm.hero.height : null);
	const halfway = formatDistance(run.km / 2);

	const soloContent = [
		<View key="head">
			<Text style={styles.meta}>{run.meta}</Text>
			<Text style={styles.title}>{run.runTitle}</Text>
		</View>,
		<RunStatsCard key="stats" seconds={run.seconds} km={run.km} />,
		run.people.length > 0 ? <TeamMatesCard key="mates" people={run.people} /> : null,
		compare.comparison ? (
			<RouteCompareCard
				key="compare"
				comparison={compare.comparison}
				previousDate={compare.previousDate}
			/>
		) : null,
		<PointsCard key="points" points={run.points} status={run.status} />,
		run.isDetail && run.splits.length ? <SplitsCard key="splits" splits={run.splits} /> : null,
		run.isDetail ? null : (
			<Button key="save" size="lg" fullWidth icon="check" onPress={run.save} testID="run-save">
				{RUN_SUMMARY_COPY.save}
			</Button>
		),
		run.isDetail ? null : (
			<Button
				key="detail"
				variant="glass"
				fullWidth
				onPress={run.openDetail}
				testID="run-open-detail"
			>
				{RUN_SUMMARY_COPY.details}
			</Button>
		),
	];

	return (
		<View style={styles.root} onLayout={onLayout}>
			{/* Esteira: os pés na esteira (e o selo) no lugar do mapa */}
			{tm.treadmill ? (
				<View style={styles.hero} pointerEvents="none">
					<TreadmillCard
						width={tm.hero.width}
						isProven={tm.treadmill.isProven}
						display={tm.display}
					/>
				</View>
			) : (
				<>
				<View style={styles.map} pointerEvents="none">
					<RunMap
						route={run.route}
						progress={1}
						interactive={false}
						friends={run.pins}
						trails={run.trails}
					/>
				</View>
				<View style={styles.map} pointerEvents="none">
					{size ? (
						<GradientLayers
							layers={theme.pace.gradients.summaryMapFade}
							width={size.width}
							height={MAP_HEIGHT}
						/>
					) : null}
				</View>
				</>
			)}
			<ScreenScroll contentStyle={styles.content}>
				{run.isGroup ? <GroupRunDetail /> : soloContent}
				{run.canShare ? <ShareActions onShare={run.share} onPost={run.post} /> : null}
			</ScreenScroll>
			{tm.treadmill ? null : (
				<View style={styles.tooltip} pointerEvents="none">
					<Tooltip>{halfway}</Tooltip>
				</View>
			)}
			{compare.isRecord && size ? <Confetti height={size.height} /> : null}
			<TreadmillProofPopup popup={tm.popup} width={tm.popupWidth} display={tm.display} />
			<View style={styles.topBar}>
				<TopBar
					title={run.title}
					onBack={run.goBack}
					right={
						run.canShare
							? { icon: "share-2", label: RUN_SUMMARY_COPY.share, onPress: run.share }
							: undefined
					}
				/>
			</View>
		</View>
	);
};
