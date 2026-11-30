import { ImageSourcePropType } from "react-native";

import type { IShareLook } from "@/lib/buddy";
import { ICrewLine, IRunCrewPin, isOwnerPin } from "@/lib/data";
import { CREW } from "@/lib/pace";
import { IS_PREVIEW } from "@/constants/preview";

import { postCrewArt } from "./crew";
import { IPostTrack } from "./route";

export interface IArtPin {
	image?: ImageSourcePropType;
	name: string;
	label?: string;
	x: number;
	y: number;
	labelAbove?: boolean;
	// Dono da corrida: o Bud dele no lugar da foto
	look?: IShareLook;
}

// Fotos de colegas no percurso são do design: só na prévia por link
const PREVIEW_PINS: IArtPin[] = IS_PREVIEW
	? [
			{ image: CREW[0], name: "", x: 33, y: 49.5 },
			{ image: CREW[1], name: "", x: 63, y: 44 },
		]
	: [];
const MAX_PINS = 3;
// Sem percurso desenhado (ninguém andou): as fotos ficam no meio da arte
const CENTER = [50, 64] as const;
// Duas fotos no mesmo lugar ficam lado a lado (em % da largura)
const NEAR = 4;
const SPREAD = 12;

interface ILegacyPin extends IArtPin {
	isOwner: boolean;
}

// Posts antigos (percurso único): cada foto no seu lugar do traçado
const placePins = (
	crew: readonly IRunCrewPin[],
	at: (fraction: number) => readonly [number, number],
): ILegacyPin[] => {
	const placed: (readonly [number, number])[] = [];
	return crew.slice(0, MAX_PINS).map((pin) => {
		const [x, y] = at(pin.at);
		const crowd = placed.filter(([px, py]) => Math.abs(px - x) < NEAR && Math.abs(py - y) < NEAR);
		placed.push([x, y]);
		return {
			image: pin.image,
			name: pin.name,
			label: pin.label,
			x: x + crowd.length * SPREAD,
			y,
			isOwner: isOwnerPin(pin, { size: crew.length }),
		};
	});
};

interface IArtPinsInput {
	track?: { crew: IRunCrewPin[]; lines?: readonly ICrewLine[] };
	real: IPostTrack | null;
	// Visual do Bud de quem postou (sem ele, a foto)
	look: IShareLook | null;
}

// Alfinetes da arte: o percurso de cada um (com `lines`) ou o percurso único
export const artPins = ({ track, real, look }: IArtPinsInput): IArtPin[] => {
	if (!track) return PREVIEW_PINS;
	const pins = track.lines?.length
		? postCrewArt({ lines: track.lines, crew: track.crew }).pins
		: placePins(track.crew, real ? real.at : () => CENTER);
	// Todo mundo com o próprio Bud; o dono, com o visual guardado no post
	return pins.map(({ isOwner, ...pin }, i) => {
		const own = (isOwner ? look : null) ?? track.crew[i]?.look;
		return own ? { ...pin, look: own } : pin;
	});
};
