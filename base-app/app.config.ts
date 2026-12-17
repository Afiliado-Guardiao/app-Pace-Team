import { ConfigContext, ExpoConfig } from "expo/config";

// Tudo vem do app.json; aqui só entra o que depende de chave ou ID guardado
// fora do app.json. Sem essas variáveis, o build sai igual.
//
// GOOGLE_MAPS_ANDROID_KEY: chave do Google Maps para Android (hoje o Android
// usa o mapa gratuito do OpenStreetMap, então fica vazia).
// EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID: ID do login com Google no iPhone (eas.json);
// o módulo precisa do "URL scheme" invertido dele.
const GOOGLE_ID_SUFFIX = ".apps.googleusercontent.com";

const withMapsKey = (config: ExpoConfig): ExpoConfig => {
	const mapsKey = process.env.GOOGLE_MAPS_ANDROID_KEY ?? "";
	if (!mapsKey) return config;
	return {
		...config,
		android: {
			...config.android,
			config: { ...config.android?.config, googleMaps: { apiKey: mapsKey } },
		},
	};
};

const withGoogleSignIn = (config: ExpoConfig): ExpoConfig => {
	const iosClientId = process.env.EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID ?? "";
	if (!iosClientId.endsWith(GOOGLE_ID_SUFFIX)) return config;
	const iosUrlScheme = `com.googleusercontent.apps.${iosClientId.slice(0, -GOOGLE_ID_SUFFIX.length)}`;
	return {
		...config,
		plugins: [
			...(config.plugins ?? []),
			["@react-native-google-signin/google-signin", { iosUrlScheme }],
		],
	};
};

export default ({ config }: ConfigContext): ExpoConfig =>
	withGoogleSignIn(withMapsKey(config as ExpoConfig));
