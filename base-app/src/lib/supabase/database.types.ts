// Tipos do schema do banco (espelham base-supabase/supabase/migrations).
// Para um projeto real, regenere com: `supabase gen types typescript`.
// Mantido enxuto: apenas o que o app consome (profiles, onboardings, RPCs).

import { IAiContext } from "./ai.types";
import { ITeamAnalytics } from "./analytics.types";
import {
	IAthleteResult,
	IFeedRow,
	IMyInvite,
	IMyStats,
	IPrivacySettings,
	IRunStatusDb,
	ITeamDetails,
	ITeamRankingEntry,
} from "./pace.types";
import { IMyPro } from "./pro.types";
import { IMyChallenges, INotificationRow, ITeamAchievements } from "./progress.types";
import { IGamePoints, ITeamGame, ITeamGameLevel, ITeamGameSpin } from "./teamGame.types";
import { ITeamHandoffChoice, ITeamHandoffResult } from "./teamHandoff.types";
import { ITeamLastRuns, ITeamOnlineMate, IVirada } from "./teamLive.types";

export interface Database {
	public: {
		Tables: {
			profiles: {
				Row: {
					id: string;
					name: string;
					birthday: string | null;
					referral_code: string;
					referred_by_code: string | null;
					referred_by_id: string | null;
					is_premium: boolean;
					handle: string | null;
					city: string | null;
					state: string | null;
					avatar_path: string | null;
					privacy: IPrivacySettings;
					created_at: string;
					updated_at: string;
				};
				Insert: {
					id: string;
					name?: string;
					birthday?: string | null;
					referral_code?: string;
					is_premium?: boolean;
				};
				Update: {
					name?: string;
					birthday?: string | null;
					handle?: string | null;
					city?: string | null;
					state?: string | null;
					avatar_path?: string | null;
					privacy?: IPrivacySettings;
					// Língua escolhida no app (avisos e PACE AI nela)
					locale?: string;
				};
				Relationships: [];
			};
			onboardings: {
				Row: {
					id: string;
					user_id: string;
					name: string | null;
					email: string | null;
					birthday: string | null;
					completed: boolean;
					completed_at: string | null;
					created_at: string;
					updated_at: string;
				};
				Insert: {
					id?: string;
					user_id: string;
					name?: string | null;
					email?: string | null;
					birthday?: string | null;
					completed?: boolean;
					completed_at?: string | null;
				};
				Update: {
					name?: string | null;
					email?: string | null;
					birthday?: string | null;
					completed?: boolean;
					completed_at?: string | null;
				};
				Relationships: [];
			};
			runs: {
				Row: {
					id: string;
					user_id: string;
					team_id: string | null;
					mode: string;
					started_at: string;
					finished_at: string;
					duration_s: number;
					distance_m: number;
					route: unknown;
					status: IRunStatusDb;
					points: number;
					created_at: string;
					source: "app" | "watch";
					external_id: string | null;
					avg_hr: number | null;
					device_name: string | null;
					// "treadmill" = esteira; estimativa pelos passos e foto do painel
					place: "street" | "treadmill";
					estimated_m: number | null;
					proof_path: string | null;
				};
				Insert: {
					mode?: string;
					started_at: string;
					finished_at: string;
					duration_s: number;
					distance_m: number;
					route?: unknown;
					source?: "app" | "watch";
					external_id?: string | null;
					avg_hr?: number | null;
					device_name?: string | null;
					place?: "street" | "treadmill";
					estimated_m?: number | null;
					proof_path?: string | null;
				};
				Update: Record<string, never>;
				Relationships: [];
			};
			ai_conversations: {
				Row: {
					id: string;
					user_id: string;
					title: string;
					created_at: string;
					updated_at: string;
				};
				Insert: Record<string, never>;
				Update: Record<string, never>;
				Relationships: [];
			};
			ai_messages: {
				Row: {
					id: string;
					conversation_id: string;
					user_id: string;
					role: "user" | "assistant";
					content: string;
					created_at: string;
				};
				Insert: Record<string, never>;
				Update: Record<string, never>;
				Relationships: [];
			};
			posts: {
				Row: {
					id: string;
					user_id: string;
					team_id: string | null;
					run_id: string | null;
					image_path: string | null;
					sample: number | null;
					seconds: number;
					km: number;
					layers: unknown;
					caption: string;
					art_route: unknown;
					art_crew: unknown;
					created_at: string;
				};
				Insert: {
					run_id?: string | null;
					image_path?: string | null;
					sample?: number | null;
					seconds?: number;
					km?: number;
					layers?: unknown;
					caption?: string;
					scope?: "personal" | "team";
					art_route?: [number, number][] | null;
					art_crew?: { photo: string | null; name: string; label?: string; at: number }[] | null;
				};
				Update: Record<string, never>;
				Relationships: [];
			};
			post_likes: {
				Row: { post_id: string; user_id: string; created_at: string };
				Insert: { post_id: string; user_id: string };
				Update: Record<string, never>;
				Relationships: [];
			};
			teams: {
				Row: { id: string; name: string; captain_id: string | null; logo_url: string | null };
				// Equipes são criadas pela RPC create_team
				Insert: Record<string, never>;
				Update: { logo_url?: string | null };
				Relationships: [];
			};
			buddy_profiles: {
				Row: {
					user_id: string;
					goals: number;
					color: string;
					last_free: string;
					equipped: string[];
					alarm_time: string | null;
					alarm_days: number[];
					hide_crown: boolean;
					studio: { color?: string | null; items?: string[] };
					updated_at: string;
				};
				Insert: {
					user_id?: string;
					color?: string;
					last_free?: string;
					equipped?: string[];
					alarm_time?: string | null;
					alarm_days?: number[];
					hide_crown?: boolean;
					studio?: { color?: string | null; items?: string[] };
				};
				Update: {
					color?: string;
					last_free?: string;
					equipped?: string[];
					alarm_time?: string | null;
					alarm_days?: number[];
					hide_crown?: boolean;
				};
				Relationships: [];
			};
			buddy_timings: {
				Row: { id: number; user_id: string; events: unknown; created_at: string };
				Insert: { events: { at: number; event: string }[] };
				Update: Record<string, never>;
				Relationships: [];
			};
		};
		Views: Record<string, never>;
		Functions: {
			apply_referral_code: {
				Args: { p_code: string };
				Returns: { usedCode: string; referrer: { name: string } };
			};
			get_referral_stats: {
				Args: Record<string, never>;
				Returns: { myCode: string; usedCode: string | null; referralsCount: number };
			};
			delete_account: {
				Args: Record<string, never>;
				Returns: undefined;
			};
			create_team: {
				Args: {
					p_name: string;
					p_city: string;
					p_region: string;
					p_size: number;
					p_country?: string;
					p_leave?: boolean;
				};
				Returns: string;
			};
			get_my_game_points: { Args: Record<string, never>; Returns: IGamePoints[] };
			get_team_game: { Args: Record<string, never>; Returns: ITeamGame | null };
			start_team_game: { Args: { p_level: ITeamGameLevel }; Returns: ITeamGame | null };
			spin_team_game: { Args: { p_game: string }; Returns: ITeamGameSpin };
			cancel_team_game: { Args: { p_game: string }; Returns: ITeamGame | null };
			start_team_handoff: { Args: Record<string, never>; Returns: string | null };
			claim_team_handoff: {
				Args: { p_token: string; p_choice?: ITeamHandoffChoice };
				Returns: ITeamHandoffResult;
			};
			update_team: {
				Args: {
					p_name: string;
					p_city: string;
					p_region: string;
					p_size: number;
					p_country?: string;
				};
				Returns: string;
			};
			join_team: { Args: { p_team_id: string }; Returns: undefined };
			join_team_by_code: { Args: { p_code: string }; Returns: string };
			leave_team: { Args: Record<string, never>; Returns: undefined };
			invite_to_team: { Args: { p_user_id: string }; Returns: undefined };
			respond_invite: { Args: { p_invite_id: string; p_accept: boolean }; Returns: undefined };
			get_my_invites: { Args: Record<string, never>; Returns: IMyInvite[] };
			search_athletes: { Args: { p_query: string }; Returns: IAthleteResult[] };
			get_team_ranking: {
				Args: { p_size: number; p_scope?: string };
				Returns: ITeamRankingEntry[];
			};
			get_team: { Args: { p_team_id: string }; Returns: ITeamDetails | null };
			get_my_team: { Args: Record<string, never>; Returns: ITeamDetails | null };
			get_my_stats: { Args: Record<string, never>; Returns: IMyStats };
			buddy_complete_goal: {
				Args: Record<string, never>;
				Returns: { goals: number; unlocked: string | null };
			};
			buddy_register_device: { Args: { p_token: string; p_platform?: string }; Returns: undefined };
			get_feed: { Args: { p_limit?: number }; Returns: IFeedRow[] };
			get_virada: { Args: Record<string, never>; Returns: IVirada | null };
			get_my_pro: { Args: Record<string, never>; Returns: IMyPro };
			get_team_analytics: { Args: Record<string, never>; Returns: ITeamAnalytics | null };
			get_ai_context: { Args: Record<string, never>; Returns: IAiContext };
			link_my_pro_to_team: { Args: Record<string, never>; Returns: undefined };
			transfer_captain: { Args: { p_user_id: string }; Returns: undefined };
			get_team_last_runs: { Args: Record<string, never>; Returns: ITeamLastRuns | null };
			get_team_online: { Args: Record<string, never>; Returns: ITeamOnlineMate[] };
			get_team_runs: { Args: { p_limit?: number }; Returns: unknown };
			get_team_run: { Args: { p_run_id: string }; Returns: unknown };
			get_run_crew: { Args: { p_run_id: string }; Returns: unknown };
			set_live_position: {
				Args: { p_lat: number; p_lng: number; p_meters?: number };
				Returns: undefined;
			};
			clear_live_position: { Args: Record<string, never>; Returns: undefined };
			go_offline: { Args: Record<string, never>; Returns: undefined };
			get_team_live_positions: { Args: Record<string, never>; Returns: unknown };
			get_athlete_profile: { Args: { p_user_id: string }; Returns: unknown };
			get_notifications: { Args: Record<string, never>; Returns: INotificationRow[] };
			report_post: { Args: { p_post_id: string; p_reason: string }; Returns: undefined };
			block_user: { Args: { p_user_id: string }; Returns: undefined };
			mark_notifications_read: { Args: { p_ids?: string[] | null }; Returns: undefined };
			get_my_challenges: { Args: Record<string, never>; Returns: IMyChallenges };
			get_team_achievements: { Args: { p_team_id: string }; Returns: ITeamAchievements };
		};
		Enums: Record<string, never>;
		CompositeTypes: Record<string, never>;
	};
}
