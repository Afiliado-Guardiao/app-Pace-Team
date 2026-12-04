import { IRankedTeam, IViradaScenario, IViradaState } from "@/lib/pace";
import { IVirada } from "@/lib/supabase";

import { DATA_COPY } from "./copy";

// Modo Virada no formato das telas (card do Início e tela da disputa).
export interface IViradaRankRow extends IRankedTeam {
	position: number;
}

export interface IViradaContribution {
	name: string;
	role: string;
	points: number;
	you?: boolean;
}

export interface IViradaView {
	state: IViradaState;
	scenario: IViradaScenario;
	// null = títulos padrão do design (prévia)
	title: { start: string; highlight: string } | null;
	team: { name: string; city: string };
	rival: { name: string; city: string };
	// "4º → 3º" ou "Agora em 1º"
	move: string;
	rows: IViradaRankRow[];
	week: { us: readonly number[]; them: readonly number[] };
	headToHead: readonly { week: string; us: number; them: number }[];
	members: IViradaContribution[];
}

const PTS_PER_KM = 8;
const MAX_KM_PER_RUN = 20;
const CLOSE_GAP = 40;
const TIGHT_GAP = 200;

// Texto do que falta: "Uma corrida de 8 km resolve." ou "24 km da equipe resolvem."
const kmToFlip = (gap: number): string => {
	const km = Math.ceil((gap + 1) / PTS_PER_KM);
	return km <= MAX_KM_PER_RUN ? DATA_COPY.oneRun(km) : DATA_COPY.teamKm(km);
};

type IScenarioPick = Pick<IViradaView, "state" | "scenario" | "title">;
type IScenarioBase = Pick<IViradaScenario, "us" | "rival" | "pos" | "rivalPos">;

// Já estamos à frente do rival (somos o 1º da cidade).
const leading = (base: IScenarioBase, rivalName: string): IScenarioPick => {
	const lead = base.us - base.rival;
	return {
		state: "done",
		title: { start: DATA_COPY.aheadTitle.start, highlight: DATA_COPY.aheadTitle.highlight },
		scenario: {
			...base,
			label: DATA_COPY.leading,
			tone: "success",
			icon: "trophy",
			msg: DATA_COPY.leadMsg(lead, rivalName),
			sub: DATA_COPY.leadSub(lead, base.pos),
			progress: 1,
		},
	};
};

const closeLabel = (isClose: boolean, isTight: boolean): string => {
	if (isClose) return DATA_COPY.almost;
	return isTight ? DATA_COPY.balanced : DATA_COPY.chasing;
};

// Rival à frente: perto (ultrapassando) ou ainda longe (disputa).
const chasing = (base: IScenarioBase): IScenarioPick => {
	const gap = base.rival - base.us;
	const progress = base.rival > 0 ? Math.min(0.99, base.us / base.rival) : 0;
	const isClose = gap <= CLOSE_GAP;
	const isTight = gap <= TIGHT_GAP;
	return {
		state: isClose ? "overtaking" : "equal",
		title: isClose
			? { start: DATA_COPY.closingTitle.start, highlight: DATA_COPY.closingTitle.highlight }
			: {
					start: DATA_COPY.scoreStart,
					highlight: isTight ? DATA_COPY.scoreTight : DATA_COPY.scoreOpen,
				},
		scenario: {
			...base,
			label: closeLabel(isClose, isTight),
			tone: isClose ? "accent" : "warning",
			icon: isClose ? "trending-up" : "scale",
			msg: isClose ? DATA_COPY.gapClose(gap + 1) : DATA_COPY.gapFar(gap + 1),
			sub: kmToFlip(gap),
			progress,
		},
	};
};

// Estado da disputa a partir do placar real (rival acima = buscando a virada).
const scenarioOf = (data: IVirada): IScenarioPick => {
	const pos = data.team.position;
	const rivalPos = data.rival?.position ?? pos;
	const base = { us: data.team.points, rival: data.rival?.points ?? 0, pos, rivalPos };
	return rivalPos > pos ? leading(base, data.rival?.name ?? "") : chasing(base);
};

export const toViradaView = (data: IVirada): IViradaView => {
	const scenario = scenarioOf(data);
	const { pos, rivalPos } = scenario.scenario;
	return {
		...scenario,
		team: { name: data.team.name, city: data.team.city },
		rival: { name: data.rival?.name ?? "", city: data.rival?.city ?? "" },
		move:
			scenario.state === "done" ? DATA_COPY.nowAt(pos) : `${String(pos)}º → ${String(rivalPos)}º`,
		rows: data.rows.map((r) => ({
			id: r.id,
			name: r.name,
			city: r.city,
			points: r.points,
			km: r.km,
			delta: 0,
			you: r.isYou,
			position: r.position,
		})),
		week: { us: data.weekDays.us, them: data.weekDays.them ?? [] },
		headToHead: data.headToHead.map((h) => ({
			week: DATA_COPY.week(h.week),
			us: h.us,
			them: h.them,
		})),
		members: data.members
			.map((m) => ({
				name: m.name || DATA_COPY.athlete,
				role: m.role === "captain" ? "Capitão" : "Atleta",
				points: m.points,
				you: m.isYou,
			}))
			.sort((a, b) => b.points - a.points),
	};
};
