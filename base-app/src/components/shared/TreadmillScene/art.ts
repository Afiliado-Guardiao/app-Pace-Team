import { ImageSourcePropType } from "react-native";

import base from "../../../../assets/treadmill/esteira-base.png";
import belt from "../../../../assets/treadmill/esteira-lona.png";
import leg from "../../../../assets/treadmill/esteira-perna.png";

// Camadas da arte da esteira: parte parada (lona vazada), textura da lona
// que rola por baixo e a perna com o tênis
export const TREADMILL_ART_IMAGES: Record<"base" | "belt" | "leg", ImageSourcePropType> = {
	base,
	belt,
	leg,
};
