import React from "react";
import { View } from "react-native";

import { Badge } from "@/components/pace";
import { ITheme, useTheme } from "@/theme";

import { RUN_TAGS_COPY } from "./constants";

interface IRunTagsProps {
	// "treadmill" = esteira (sem GPS); proof = tem a foto do painel
	place?: "street" | "treadmill";
	proof?: boolean;
}

const createRunTagsStyles = (theme: ITheme) => ({
	row: { flexDirection: "row" as const, gap: theme.pace.spacing[1.5] },
});

// Selos da corrida na esteira, para a equipe e os adversários verem: "Esteira"
// e, com a foto do painel, "Comprovada". Corrida na rua não mostra nada.
export const RunTags: React.FC<IRunTagsProps> = ({ place, proof = false }) => {
	const { theme } = useTheme();
	const styles = createRunTagsStyles(theme);
	if (place !== "treadmill") return null;
	return (
		<View style={styles.row} testID="run-tags">
			<Badge tone="info">{RUN_TAGS_COPY.treadmill}</Badge>
			{proof ? <Badge tone="success">{RUN_TAGS_COPY.proof}</Badge> : null}
		</View>
	);
};
