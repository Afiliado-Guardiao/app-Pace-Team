import { Platform } from "react-native";

import { ILocale } from "./types";

// Os textos do app falam "iPhone". No Android, a mesma frase sai com
// "celular" (e o jeito certo de cada língua), sem duplicar os textos.
type IRule = readonly [RegExp, string];

const RULES: Record<ILocale, readonly IRule[]> = {
	"pt-BR": [
		[/nos Ajustes do iPhone/g, "nas Configurações do celular"],
		[/Ajustes do iPhone/g, "Configurações do celular"],
		[/iPhone/g, "celular"],
	],
	"en-US": [
		[/\b(on|in) iPhone\b/g, "$1 your phone"],
		[/iPhone app/g, "Android app"],
		[/iPhone/g, "phone"],
	],
	"es-ES": [[/iPhone/g, "móvil"]],
	"fr-FR": [
		[/de l['’]iPhone/g, "du téléphone"],
		[/l['’]iPhone/g, "le téléphone"],
		[/sur iPhone/g, "sur le téléphone"],
		[/app iPhone/g, "app Android"],
		[/iPhone/g, "téléphone"],
	],
	"de-DE": [[/iPhone/g, "Handy"]],
	"it-IT": [
		[/dell['’]iPhone/g, "del telefono"],
		[/sull['’]iPhone/g, "sul telefono"],
		[/l['’]iPhone/g, "il telefono"],
		[/su iPhone/g, "sul telefono"],
		[/per iPhone/g, "per Android"],
		[/iPhone/g, "telefono"],
	],
};

export const IS_ANDROID = Platform.OS === "android";

export const toDeviceWord = (text: string, locale: ILocale): string => {
	if (!IS_ANDROID || !text.includes("iPhone")) return text;
	return RULES[locale].reduce((acc, [re, to]) => acc.replace(re, to), text);
};
