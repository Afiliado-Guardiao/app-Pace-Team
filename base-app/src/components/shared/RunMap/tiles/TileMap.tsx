import React from "react";
import { Text, View } from "react-native";

import { useTheme } from "@/theme";

import { RUN_MAP_COPY } from "../constants";
import { EndPin, FriendPin, MePin, RegionLabel, StartPin } from "../markers";
import { createRunMapStyles, ROUTE_HALO, ROUTE_WIDTH } from "../styles";
import { IRunMapProps } from "../types";

import { ATTRIBUTION } from "./constants";
import { createTileMapStyles } from "./styles";
import { TileLayer } from "./TileLayer";
import { TileOverlay } from "./TileOverlay";
import { TilePin } from "./TilePin";
import { useTileMap } from "./useTileMap";

const PHOTO_ANCHOR = 0.35;

// Mapa da corrida no Android, sem Google: quadradinhos gratuitos do
// OpenStreetMap escurecidos, com a mesma rota, marcadores e regiões do iPhone.
export const TileMap: React.FC<IRunMapProps> = (props) => {
	const { theme } = useTheme();
	const styles = createRunMapStyles(theme);
	const tile = createTileMapStyles(theme);
	const map = useTileMap(props, {
		route: styles.routeColor,
		halo: styles.routeHalo,
		leader: styles.leaderColor,
		crew: styles.crewColor,
		routeWidth: ROUTE_WIDTH,
		haloWidth: ROUTE_HALO,
	});
	const {
		showRoute = true,
		showMe = false,
		progress = 1,
		meImage,
		meLook,
		friends,
		regions,
	} = props;
	const isFinished = showRoute && progress >= 1 && !showMe;
	const hasBadge = Boolean(meLook ?? meImage);
	const size = map.size;

	return (
		<View
			style={[styles.map, props.style, tile.frame]}
			onLayout={map.onLayout}
			{...map.panHandlers}
		>
			{size ? (
				<>
					<TileLayer camera={map.camera} size={size} />
					<View pointerEvents="none" style={tile.dim} />
					<TileOverlay
						camera={map.camera}
						size={size}
						lines={map.lines}
						regions={regions}
						regionStroke={styles.routeColor}
						regionFill={styles.regionFill}
					/>
					{regions?.map((r, i) => (
						<TilePin key={`rl-${String(i)}`} at={r.center} camera={map.camera} size={size}>
							<RegionLabel count={r.count} label={r.label} />
						</TilePin>
					))}
					<TilePin at={map.start} camera={map.camera} size={size}>
						<StartPin />
					</TilePin>
					<TilePin at={isFinished ? map.end : null} camera={map.camera} size={size}>
						<EndPin />
					</TilePin>
					{friends?.map((f, i) => (
						<TilePin
							key={f.id ?? `f-${String(i)}`}
							at={f.position}
							camera={map.camera}
							size={size}
							anchorY={PHOTO_ANCHOR}
						>
							<FriendPin image={f.image} look={f.look} name={f.name ?? f.label} label={f.label} />
						</TilePin>
					))}
					<TilePin
						at={showMe || showRoute ? map.mePosition : null}
						camera={map.camera}
						size={size}
						anchorY={hasBadge ? PHOTO_ANCHOR : undefined}
					>
						{hasBadge ? (
							<FriendPin
								image={meImage}
								look={meLook}
								name={RUN_MAP_COPY.you}
								label={RUN_MAP_COPY.you}
							/>
						) : (
							<MePin />
						)}
					</TilePin>
					<Text pointerEvents="none" style={tile.attribution}>
						{ATTRIBUTION}
					</Text>
				</>
			) : null}
		</View>
	);
};
