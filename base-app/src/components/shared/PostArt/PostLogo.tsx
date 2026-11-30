import React from "react";
import { View, ViewStyle } from "react-native";

import { Logo } from "@/components/pace";

interface IPostLogoProps {
	cqw: number;
	logoStyle: ViewStyle;
}

const LOGO_WIDTH = 34;
const LOGO_RATIO = 1659 / 215;

// Logo PACE TEAM no rodapé do post (o Bud de quem postou fica na bolinha do
// percurso, não mais no topo)
export const PostLogo: React.FC<IPostLogoProps> = ({ cqw, logoStyle }) => (
	<View style={logoStyle} pointerEvents="none">
		<Logo variant="horizontal" height={(LOGO_WIDTH * cqw) / LOGO_RATIO} />
	</View>
);
