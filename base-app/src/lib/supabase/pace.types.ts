// Retornos das funções RPC do PACE TEAM (jsonb em camelCase, ver
// base-supabase/supabase/migrations/*_pace_team_rpc.sql).

export interface ITeamRankingEntry {
	id: string;
	name: string;
	city: string;
	points: number;
	km: number;
	position: number;
	// Posições ganhas (+) ou perdidas (−) em relação à semana passada
	delta: number;
	logoUrl: string | null;
	isYou: boolean;
	members: number;
}

export interface ITeamMemberStat {
	id: string;
	name: string;
	role: "captain" | "athlete";
	isYou: boolean;
	km: number;
	points: number;
	// Foto de perfil (caminho no bucket "avatars")
	avatarPath?: string | null;
}

export interface ITeamInviteRow {
	id: string;
	name: string;
	status: "pending" | "accepted";
}

export interface ITeamDetails {
	id: string;
	name: string;
	city: string;
	region: string | null;
	state: string | null;
	// Código do país (BR, PT, US…)
	country?: string;
	size: number;
	description: string | null;
	logoUrl: string | null;
	inviteCode: string;
	createdAt: string;
	isCaptain: boolean;
	isMine: boolean;
	position: number;
	points: number;
	km: number;
	totalKm: number;
	members: ITeamMemberStat[];
	invites: ITeamInviteRow[];
	// Km da equipe de segunda a domingo
	weekDays: number[];
}

export interface IMyInvite {
	id: string;
	teamId: string;
	teamName: string;
	city: string;
	size: number;
	members: number;
}

export interface IAthleteResult {
	id: string;
	name: string;
	handle: string;
	hasTeam: boolean;
}

export interface IMyStats {
	runs: number;
	km: number;
	// Segundos por km
	avgPace: number;
	weekKm: number;
	weekPoints: number;
	weekRuns: number;
	monthKm: number;
	monthRuns: number;
	monthPoints: number;
	weekDays: number[];
	monthWeeks: number[];
}

export interface IFeedRow {
	id: string;
	authorId: string;
	name: string;
	// Foto do autor (bucket "avatars")
	avatarPath?: string | null;
	team: string;
	teamId: string | null;
	teamLogo?: string | null;
	// Posição da equipe no ranking da cidade nesta semana
	teamRank?: number | null;
	// "personal" = no perfil do autor; "team" = post da equipe
	scope?: "personal" | "team";
	// Desenho do percurso (começa em [0, 0]; nunca coordenada de GPS)
	route?: [number, number][];
	// Fotos de quem correu junto, como na tela de postar
	crew?: { photo: string | null; name: string; label?: string; at: number }[];
	// Corrida em equipe: quem correu junto (get_run_crew), sempre atual
	runId?: string | null;
	runCrew?: unknown;
	// A corrida do post foi na esteira (e tem a foto do painel)
	runPlace?: "street" | "treadmill";
	runProof?: boolean;
	imagePath: string | null;
	sample: number | null;
	seconds: number;
	km: number;
	layers: { route: boolean; stats: boolean; badge: boolean; bud?: unknown };
	// Bud do autor hoje (posts antigos não guardaram o Bud no post)
	authorLook?: unknown;
	caption: string;
	createdAt: string;
	likes: number;
	isLiked: boolean;
	isMine: boolean;
}

export type IRunStatusDb = "pending" | "valid" | "invalid";

// Folha "Privacidade" do Perfil (profiles.privacy)
export interface IPrivacySettings {
	showCity: boolean;
	publicProfile: boolean;
	shareRoutes: boolean;
	hideRouteEnds: boolean;
}
