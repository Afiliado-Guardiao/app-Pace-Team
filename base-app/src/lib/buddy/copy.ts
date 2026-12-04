import { localize } from "@/i18n";

import {
	BUDDY_ACCESSORIES,
	BUDDY_COLORS,
	BUDDY_PRO_ACCESSORIES,
	BUDDY_PRO_EFFECTS,
	IBuddyAccessoryId,
	IBuddyColorId,
	IBuddyEffectId,
} from "./constants";
import { BUDDY_NAMES_TRANSLATIONS, BUDDY_TEXT_TRANSLATIONS } from "./translations";

// Textos do Buddy que o usuário vê fora das telas (requisitos dos acessórios
// e avisos agendados no iPhone), em português (base); outras línguas em translations.ts
export const BUDDY_TEXT_PT = {
	leaderOnly: "Só líder",
	goalsProgress: (done: string, need: string): string => `${done}/${need} metas`,
	sickTitle: "Tô com febre…",
	sickBody: "Faz 7 dias sem correr. Um trote leve já me cura. Dois toques atrás do celular e bora!",
	alarmTitle: "Hora de correr!",
	alarmBody: "O Buddy tá te esperando. Dois toques atrás do celular e bora.",
} as const;

export const BUDDY_TEXT = localize(BUDDY_TEXT_PT, BUDDY_TEXT_TRANSLATIONS);

const namesOf = <K extends string>(list: readonly { id: K; name: string }[]): Record<K, string> =>
	Object.fromEntries(list.map((item) => [item.id, item.name])) as Record<K, string>;

// Nomes de cores, acessórios e efeitos: o português vem dos próprios dados
// (constants.ts); a tradução é por id
export const BUDDY_NAMES_PT = {
	colors: Object.fromEntries(
		Object.entries(BUDDY_COLORS).map(([id, pal]) => [id, pal.name]),
	) as Record<IBuddyColorId, string>,
	accessories: namesOf([...BUDDY_ACCESSORIES, ...BUDDY_PRO_ACCESSORIES]) as Partial<
		Record<IBuddyAccessoryId, string>
	>,
	effects: namesOf(BUDDY_PRO_EFFECTS),
};

const BUDDY_NAMES = localize(BUDDY_NAMES_PT, BUDDY_NAMES_TRANSLATIONS);

// Lidos na hora de desenhar (seguem a língua escolhida)
export const buddyColorName = (id: IBuddyColorId): string => BUDDY_NAMES.colors[id];

export const buddyAccessoryName = (acc: { id: IBuddyAccessoryId; name: string }): string =>
	BUDDY_NAMES.accessories[acc.id] ?? acc.name;

export const buddyEffectName = (id: IBuddyEffectId): string => BUDDY_NAMES.effects[id];
