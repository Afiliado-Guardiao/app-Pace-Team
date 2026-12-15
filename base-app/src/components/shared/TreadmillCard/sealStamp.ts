import { Easing, Keyframe } from "react-native-reanimated";

// O selo cai grande e girado sobre a esteira e "carimba" (bate, encolhe um
// pouco e assenta), logo depois da imagem dos pés aparecer
export const SEAL_STAMP = new Keyframe({
	0: { opacity: 0, transform: [{ scale: 2.6 }, { rotate: "-18deg" }] },
	65: {
		opacity: 1,
		transform: [{ scale: 0.9 }, { rotate: "3deg" }],
		easing: Easing.in(Easing.cubic),
	},
	100: { opacity: 1, transform: [{ scale: 1 }, { rotate: "0deg" }], easing: Easing.out(Easing.quad) },
})
	.duration(620)
	.delay(750);

// Quando o selo assenta (para a vibração acompanhar o carimbo)
export const SEAL_STAMP_LANDS_MS = 750 + 620 * 0.65;
