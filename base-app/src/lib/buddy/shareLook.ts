import {
	BUDDY_ACCESSORIES,
	BUDDY_COLORS,
	BUDDY_CROWN,
	BUDDY_PRO_ACCESSORIES,
	IBuddyAccessoryId,
	IBuddyColorId,
} from "./constants";

// Visual do Bud que vai junto no post (cor + acessórios, grátis ou do
// Studio). Fica guardado no próprio post: quem vê o feed vê o Bud de quem
// postou na bolinha do percurso.
export interface IShareLook {
	color: IBuddyColorId;
	accessories: IBuddyAccessoryId[];
}

// Inclui a coroa do 1º da equipe (ela vai junto se ele estiver usando)
const ACCESSORY_IDS = new Set<string>([
	...[...BUDDY_ACCESSORIES, ...BUDDY_PRO_ACCESSORIES].map((a) => a.id),
	BUDDY_CROWN,
]);

const isColor = (v: unknown): v is IBuddyColorId => typeof v === "string" && v in BUDDY_COLORS;
const isAccessory = (v: unknown): v is IBuddyAccessoryId =>
	typeof v === "string" && ACCESSORY_IDS.has(v);

// Lê o visual guardado num post (de uma versão antiga ou de outro aparelho):
// só a cor e os acessórios que o app conhece.
export const toShareLook = (raw: unknown): IShareLook | null => {
	if (!raw || typeof raw !== "object") return null;
	const { color, accessories } = raw as { color?: unknown; accessories?: unknown };
	if (!isColor(color)) return null;
	const list = Array.isArray(accessories) ? accessories.filter(isAccessory).slice(0, 6) : [];
	return { color, accessories: list };
};
