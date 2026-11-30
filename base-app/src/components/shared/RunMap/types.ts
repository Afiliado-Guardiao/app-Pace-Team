import { ImageSourcePropType, StyleProp, ViewStyle } from "react-native";

import type { IBuddyFaceLook } from "@/components/buddy";

export type ILatLng = readonly [number, number];

export interface IMapRegionBubble {
	center: ILatLng;
	// raio em metros
	radius: number;
	count: string;
	label: string;
}

export interface IMapFriend {
	// Quem é (mantém a foto certa no marcador certo)
	id?: string;
	position: ILatLng;
	// Foto do perfil (sem ela, as iniciais de `name`)
	image?: ImageSourcePropType;
	// Bud dele (cor e acessórios): vai no lugar da foto
	look?: IBuddyFaceLook | null;
	name?: string;
	label: string;
}

export interface IRunMapProps {
	// Pontos da rota a desenhar (lat, lng)
	route: readonly ILatLng[];
	// Fração da rota desenhada (0–1), para a animação do protótipo
	progress?: number;
	showRoute?: boolean;
	// Mostra o ponto pulsante do atleta (no fim do trecho desenhado ou em `me`)
	showMe?: boolean;
	me?: ILatLng | null;
	// Foto do atleta no lugar do ponto branco (correndo com a equipe)
	meImage?: ImageSourcePropType;
	// Bud do atleta (cor e acessórios) na bolinha dele, no lugar da foto
	meLook?: IBuddyFaceLook | null;
	regions?: readonly IMapRegionBubble[];
	friends?: readonly IMapFriend[];
	// Corrida em grupo: por onde passou quem vai na frente (outra cor)
	leaderTrail?: readonly ILatLng[];
	// Corrida da equipe já feita: o percurso de cada colega (em branco); o
	// mapa enquadra todos
	trails?: readonly (readonly ILatLng[])[];
	interactive?: boolean;
	// Corrida ao vivo: a câmera acompanha o atleta (em `me` ou na ponta da rota)
	follow?: boolean;
	// Acompanhando, mas a pessoa arrastou ou deu zoom: a câmera espera a mira
	followPaused?: boolean;
	// A pessoa mexeu no mapa (arrastou ou deu zoom)
	onUserMove?: () => void;
	// Botão da mira: cada número novo leva a câmera até `me`
	recenter?: number;
	style?: StyleProp<ViewStyle>;
}
