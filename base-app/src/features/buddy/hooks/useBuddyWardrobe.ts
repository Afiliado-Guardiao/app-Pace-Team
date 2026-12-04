import { useWindowDimensions } from "react-native";

import {
	BUDDY_ACCESSORIES,
	BUDDY_COLORS,
	BUDDY_CROWN,
	BUDDY_FREE_COLORS,
	BUDDY_TIER_COLORS,
	IBuddyAccessoryId,
	IBuddyColorId,
} from "@/lib/buddy/constants";
import { buddyAccessoryName, buddyColorName } from "@/lib/buddy/copy";
import { isUnlocked, requirementText } from "@/lib/buddy/rules";
import { useBuddyStore } from "@/lib/buddy/store";
import { useBuddyContext } from "@/lib/buddy/useBuddyContext";
import { useBuddyLook } from "@/lib/buddy/useBuddyLook";

import { BUDDY_SCREEN_COPY as C } from "../constants";

export interface IColorItem {
	id: IBuddyColorId;
	name: string;
	sub: string;
	isLocked: boolean;
	isSelected: boolean;
}

export interface IAccessoryItem {
	id: IBuddyAccessoryId | "base";
	name: string;
	req: string;
	isLocked: boolean;
	isWorn: boolean;
}

const SIDE = 20;

// Largura de cada célula numa grade de n colunas
const cellWidth = (screen: number, columns: number, gap: number): number =>
	(screen - SIDE * 2 - gap * (columns - 1)) / columns;

// "Seu Buddy": cores, cores do ranking (só a do nível atual) e acessórios.
export const useBuddyWardrobe = () => {
	const { width } = useWindowDimensions();
	const ctx = useBuddyContext();
	const goals = useBuddyStore((s) => s.goals);
	const { color, accessories } = useBuddyLook();

	const colorItem = (id: IBuddyColorId): IColorItem => {
		const pal = BUDDY_COLORS[id];
		const isFree = !pal.tier || ctx.rank === id;
		const name = buddyColorName(id);
		return {
			id,
			name,
			sub: pal.tier ? (isFree ? C.yourTier : C.onlyTier(name)) : "",
			isLocked: !isFree,
			isSelected: color === id,
		};
	};

	// A coroa não conta como acessório escolhido (vai sozinha para o 1º)
	const chosen = accessories.filter((id) => id !== BUDDY_CROWN);
	const hasCrown = accessories.includes(BUDDY_CROWN);
	const crownReq = hasCrown ? C.crownWearing : C.crownHidden;
	const accItems: IAccessoryItem[] = [
		{
			id: "base",
			name: C.nothing,
			req: chosen.length === 0 ? C.wearing : C.removeAll,
			isLocked: false,
			isWorn: chosen.length === 0,
		},
		{
			id: BUDDY_CROWN,
			name: C.crown,
			req: ctx.isLeader ? crownReq : C.crownLeaderOnly,
			isLocked: !ctx.isLeader,
			isWorn: hasCrown,
		},
		...BUDDY_ACCESSORIES.map((a) => {
			const isFree = isUnlocked(a, goals, ctx);
			const isWorn = accessories.includes(a.id);
			return {
				id: a.id,
				name: buddyAccessoryName(a),
				req: isFree ? (isWorn ? C.wearing : C.unlocked) : requirementText(a, goals),
				isLocked: !isFree,
				isWorn,
			};
		}),
	];

	return {
		color,
		colors: BUDDY_FREE_COLORS.map(colorItem),
		tierColors: BUDDY_TIER_COLORS.map(colorItem),
		accItems,
		cells: {
			color: cellWidth(width, 5, 6),
			tier: cellWidth(width, 3, 6),
			acc: cellWidth(width, 4, 8),
		},
		pickColor: (item: IColorItem) => {
			if (!item.isLocked) useBuddyStore.getState().setColor(item.id, !!BUDDY_COLORS[item.id].tier);
		},
		equip: (item: IAccessoryItem) => {
			if (item.isLocked) return;
			const store = useBuddyStore.getState();
			// Coroa: só mostra ou esconde (ela é do 1º da equipe, não se escolhe)
			if (item.id === BUDDY_CROWN) store.setHideCrown(!store.hideCrown);
			else store.equip(item.id);
		},
	};
};
