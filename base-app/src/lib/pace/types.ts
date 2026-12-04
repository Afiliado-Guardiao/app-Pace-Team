import { ImageSourcePropType } from "react-native";

import type { IShareLook } from "@/lib/buddy/shareLook";

export type IRunStatus = "valid" | "pending" | "invalid";

export interface IAthlete {
	name: string;
	handle: string;
	city: string;
}

export interface ITeamSummary {
	name: string;
	city: string;
	size: number;
	rank: number;
	points: number;
	km: number;
}

export interface ITeamMember {
	id?: string;
	name: string;
	role: "Capitão" | "Atleta";
	km: number;
	pts: number;
	you?: boolean;
	// Foto do perfil do atleta (null = iniciais)
	avatarUrl?: string | null;
	// Com o app aberto agora ou correndo com a equipe
	isOnline?: boolean;
}

export interface IRankedTeam {
	id?: string;
	name: string;
	city: string;
	points: number;
	km: number;
	delta: number;
	you?: boolean;
	// Escudo que o capitão colocou (null = sigla)
	logoUrl?: string | null;
}

export interface IRun {
	id: number | string;
	title: string;
	date: string;
	km: string;
	// Unidade da distância ("m" abaixo de 1 km; sem ela, "km")
	unit?: string;
	time: string;
	pace: string;
	pts: number;
	status: IRunStatus;
	image: ImageSourcePropType;
	// Percurso gravado pelo GPS (só nas corridas reais; a prévia não tem)
	route?: readonly (readonly [number, number])[];
	// Veio do relógio (app Saúde); hr = média de batimentos, quando mediu
	isWatch?: boolean;
	hr?: number | null;
	// Esteira (sem GPS) e, com a foto do painel, comprovada
	place?: "street" | "treadmill";
	proof?: boolean;
}

export interface IOnlineFriend {
	name: string;
	image: ImageSourcePropType;
	// Fração do ritmo do usuário e vantagem no percurso (simulação do protótipo)
	pace: number;
	lead: number;
}

// Arte gerada no app (post do próprio atleta): foto + métricas da corrida
export interface IFeedPostArt {
	seconds: number;
	km: number;
	// bud = Bud de quem postou (vai na bolinha dele no percurso)
	layers: { route: boolean; stats: boolean; badge: boolean; bud?: unknown };
	// Desenho do percurso (posts reais); sem ele, o traçado de exemplo da prévia
	route?: readonly (readonly [number, number])[];
	// Fotos redondas no percurso (foto, nome e "Nome · km · ritmo")
	crew?: readonly { photo: string | null; name: string; label?: string; at: number }[];
	// Corrida em equipe: todos que correram junto, atualizado pelo servidor
	// (o percurso de cada um, quem ainda corre vira os números finais)
	runners?: readonly IFeedCrewRunner[];
}

// Um de quem correu junto no post (mesmo formato do useRunCrew)
export interface IFeedCrewRunner {
	userId: string;
	name: string;
	photo: string | null;
	isOwner: boolean;
	isYou: boolean;
	isLive: boolean;
	km: number;
	seconds: number;
	shape: [number, number][];
	// Bud dele (cor e acessórios) para a bolinha do percurso
	look?: IShareLook | null;
}

export interface IFeedPost {
	id: string;
	// Autor e foto enviada (posts reais: denunciar, bloquear, apagar)
	authorId?: string;
	// Foto do autor (null = iniciais)
	avatarUrl?: string | null;
	teamId?: string | null;
	teamLogo?: string | null;
	// Post da equipe (foto do grupo): o cabeçalho mostra a equipe
	isTeamPost?: boolean;
	isMine?: boolean;
	imagePath?: string | null;
	image: ImageSourcePropType;
	art?: IFeedPostArt;
	// Corrida na esteira (selo para a equipe e os adversários) e comprovada
	runPlace?: "street" | "treadmill";
	runProof?: boolean;
	name: string;
	with?: string;
	team: string;
	rank: number;
	up: boolean;
	time: string;
	likes: number;
	// Já curtido por mim (posts reais do feed)
	isLiked?: boolean;
	comments: number;
	caption: string;
}

export type INotificationTone = "danger" | "accent" | "success" | "neutral";

export interface INotification {
	id: string;
	group: "Hoje" | "Esta semana";
	icon: string;
	tone: INotificationTone;
	title: string;
	sub: string;
	time: string;
	unread?: boolean;
	link?: "disputa" | "team" | "challenges" | "ranking" | "team_run";
	invite?: boolean;
}
