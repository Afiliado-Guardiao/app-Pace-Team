import { supabase } from "./client";

// Corrida de um colega (ou minha) vista pela equipe. O percurso vem vazio
// quando o colega não liga "Compartilhar rotas com a equipe".
export interface ITeamRunRow {
	id: string;
	userId: string;
	name: string;
	avatarPath: string | null;
	isYou: boolean;
	startedAt: string;
	seconds: number;
	km: number;
	points: number;
	status: "pending" | "valid" | "invalid";
	mode: string;
	route: [number, number][];
	// Esteira (sem GPS) e, com a foto do painel, comprovada
	place?: "street" | "treadmill";
	proof?: boolean;
}

// Quem correu junto no mesmo horário (isLive = ainda está correndo: números
// e percurso até agora)
export interface ITeamRunMate {
	userId: string;
	name: string;
	avatarPath: string | null;
	isYou: boolean;
	isLive?: boolean;
	km: number;
	seconds: number;
	route: [number, number][];
}

export interface ITeamRunDetail extends ITeamRunRow {
	mates: ITeamRunMate[];
}

// Colega correndo agora (posição dos últimos 2 min)
export interface ILivePosition {
	userId: string;
	name: string;
	avatarPath: string | null;
	lat: number;
	lng: number;
	// Quanto já correu (m) e, só de quem vai na frente, por onde passou
	meters?: number;
	trail?: [number, number][];
	at: string;
	// Bud do colega (cor e acessórios), para a bolinha dele no mapa
	look?: unknown;
}

const isPoint = (value: unknown): value is [number, number] =>
	Array.isArray(value) && typeof value[0] === "number" && typeof value[1] === "number";

const cleanRoute = (route: unknown): [number, number][] =>
	Array.isArray(route) ? route.filter(isPoint) : [];

export async function getTeamRuns(limit = 40): Promise<ITeamRunRow[]> {
	const { data, error } = await supabase.rpc("get_team_runs", { p_limit: limit });
	if (error) throw error;
	const rows = (data ?? []) as ITeamRunRow[];
	return rows.map((r) => ({ ...r, route: cleanRoute(r.route) }));
}

export async function getTeamRun(id: string): Promise<ITeamRunDetail | null> {
	const { data, error } = await supabase.rpc("get_team_run", { p_run_id: id });
	if (error) throw error;
	const run = data as ITeamRunDetail | null;
	if (!run) return null;
	return {
		...run,
		route: cleanRoute(run.route),
		mates: run.mates.map((m) => ({ ...m, route: cleanRoute(m.route) })),
	};
}

// Corrida salva: a equipe recebe o push "fulano concluiu uma corrida"
export async function pushTeamRun(runId: string): Promise<void> {
	const { error } = await supabase.functions.invoke("team-run-push", { body: { runId } });
	if (error) throw error;
}

// Correndo com a equipe: manda a minha posição (os colegas veem no mapa)
export async function setLivePosition(lat: number, lng: number, meters: number): Promise<void> {
	const { error } = await supabase.rpc("set_live_position", {
		p_lat: lat,
		p_lng: lng,
		p_meters: Math.round(meters),
	});
	if (error) throw error;
}

// Terminou: apaga a posição (ninguém mais vê onde a pessoa está)
export async function clearLivePosition(): Promise<void> {
	const { error } = await supabase.rpc("clear_live_position");
	if (error) throw error;
}

export async function getTeamLivePositions(): Promise<ILivePosition[]> {
	const { data, error } = await supabase.rpc("get_team_live_positions");
	if (error) throw error;
	return ((data ?? []) as ILivePosition[]).map((p) => ({
		...p,
		trail: Array.isArray(p.trail) ? p.trail.filter(isPoint) : [],
	}));
}

// Perfil de outro atleta (feed, equipe). Perfil fechado vem sem números.
export interface IAthleteProfile {
	id: string;
	name: string;
	handle: string | null;
	avatarPath: string | null;
	isYou: boolean;
	isPrivate: boolean;
	city: string | null;
	state: string | null;
	team: {
		id: string;
		name: string;
		logoUrl: string | null;
		size: number;
		city: string;
		position: number;
	} | null;
	stats: { runs: number; totalKm: number; weekKm: number; weekPoints: number } | null;
}

export async function getAthleteProfile(id: string): Promise<IAthleteProfile | null> {
	const { data, error } = await supabase.rpc("get_athlete_profile", { p_user_id: id });
	if (error) throw error;
	return data as IAthleteProfile | null;
}
