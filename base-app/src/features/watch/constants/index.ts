import { Platform } from "react-native";

import { IFloatingToastData } from "@/components/pace";
import { localize } from "@/i18n";

import {
	WATCH_ANDROID_BRANDS_PT,
	WATCH_ANDROID_BRANDS_TRANSLATIONS,
	WATCH_ANDROID_PT,
	WATCH_ANDROID_TOASTS_PT,
	WATCH_ANDROID_TOASTS_TRANSLATIONS,
	WATCH_ANDROID_TRANSLATIONS,
} from "./android";
import {
	WATCH_BRANDS_TRANSLATIONS,
	WATCH_TOASTS_TRANSLATIONS,
	WATCH_TRANSLATIONS,
} from "./translations";

// Textos em português (base); as outras línguas ficam em translations.ts
export const WATCH_PT = {
	title: "Relógio e Apple Saúde",
	heroTitle: "Correu com o relógio? Vale ponto.",
	heroBody:
		"Conecte o PACE TEAM ao app Saúde do iPhone. As corridas que o seu relógio salvar lá entram sozinhas no seu histórico e somam pontos para você e para a equipe.",
	connect: "Conectar ao Apple Saúde",
	connecting: "Abrindo…",
	syncNow: "Buscar corridas agora",
	syncing: "Buscando…",
	disconnect: "Desconectar",
	connectedTitle: "Conectado",
	since: "Corridas a partir de",
	lastSync: "Última busca",
	never: "ainda não buscou",
	imported: "Corridas do relógio",
	brandsTitle: "Como ligar no seu relógio",
	rules:
		"Vale ponto com as mesmas regras das corridas do app (mínimo 1 minuto e 100 m). Só entram corridas a partir do dia em que você conectou. Correu com o app e o relógio ao mesmo tempo? Conta uma vez só.",
	privacy:
		"O PACE TEAM só lê as suas corridas (distância, tempo, batimentos e percurso). Não escreve nada no app Saúde e não usa esses dados para anúncio.",
	checkAccess:
		"Não chegou nenhuma corrida? Confira em Ajustes › Saúde › Acesso a Dados e Dispositivos › PACE TEAM se as corridas estão liberadas.",
	unavailable: "O app Saúde só existe no iPhone.",
	importedTitle: (count: number): string =>
		count === 1 ? "1 corrida do relógio chegou" : `${String(count)} corridas do relógio chegaram`,
	// Datas: "17 de nov", "agora há pouco", "há 12 min"
	months: ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"],
	dayLabel: (day: string, month: string): string => `${day} de ${month}`,
	justNow: "agora há pouco",
	minutesAgo: (minutes: string): string => `há ${minutes} min`,
} as const;

const IS_ANDROID = Platform.OS === "android";

// Android: troca só os textos do Apple Saúde pelos do Health Connect, em cada língua
const withAndroid = <T extends object>(base: T, extra: object): T => {
	const out: Record<string, object> = {};
	for (const [locale, tr] of Object.entries(base)) {
		const more: unknown = (extra as Record<string, unknown>)[locale];
		out[locale] = { ...(tr as object), ...(more as object) };
	}
	return out as T;
};

export const WATCH_COPY = IS_ANDROID
	? localize(
			{ ...WATCH_PT, ...WATCH_ANDROID_PT },
			withAndroid(WATCH_TRANSLATIONS, WATCH_ANDROID_TRANSLATIONS),
		)
	: localize(WATCH_PT, WATCH_TRANSLATIONS);

export const WATCH_TOASTS_PT = {
	connected: {
		tone: "success",
		icon: "watch",
		title: "Relógio conectado",
		message: "Suas próximas corridas do relógio entram sozinhas.",
	},
	unavailable: {
		tone: "danger",
		icon: "watch",
		title: "Apple Saúde indisponível",
		message: "O app Saúde só existe no iPhone.",
	},
	none: { tone: "info", icon: "watch", title: "Nenhuma corrida nova do relógio" },
	error: {
		tone: "danger",
		icon: "wifi-off",
		title: "Não deu para buscar agora",
		message: "Confira a internet e tente de novo.",
	},
} satisfies Record<string, IFloatingToastData>;

export const WATCH_TOASTS = localize(WATCH_TOASTS_PT, WATCH_TOASTS_TRANSLATIONS);

// Só no Android: Health Connect ausente e acesso negado
export const WATCH_ANDROID_TOASTS = localize(
	WATCH_ANDROID_TOASTS_PT,
	WATCH_ANDROID_TOASTS_TRANSLATIONS,
);

export const importedToast = (count: number): IFloatingToastData => ({
	tone: "success",
	icon: "watch",
	title: WATCH_COPY.importedTitle(count),
});

// Onde ligar o envio ao app Saúde em cada relógio (texto curto, sem prometer
// o caminho exato dos menus, que muda de versão para versão)
export const WATCH_BRANDS_PT: readonly { name: string; how: string }[] = [
	{ name: "Apple Watch", how: "Já vai sozinho: corra com o app Treino (Correr ao ar livre)." },
	{ name: "Garmin", how: "No app Garmin Connect, ligue o Apple Saúde nos apps conectados." },
	{
		name: "Polar, Coros, Suunto, Amazfit",
		how: "No app do relógio, procure Apple Saúde (ou Saúde) e ligue.",
	},
	{ name: "Strava", how: "No Strava, ligue o Apple Saúde em Configurações › Aplicativos." },
];

export const WATCH_BRANDS = IS_ANDROID
	? localize(WATCH_ANDROID_BRANDS_PT, WATCH_ANDROID_BRANDS_TRANSLATIONS)
	: localize(WATCH_BRANDS_PT, WATCH_BRANDS_TRANSLATIONS);
