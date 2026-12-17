import { Platform } from "react-native";

// "Entrar com Apple" só existe no iPhone (e na prévia web)
export const APPLE_SIGN_IN_ENABLED = Platform.OS !== "android";

// Login com Google: IDs do Google Cloud (APIs e serviços › Credenciais). Não
// são segredo (vão dentro do app), ficam no eas.json.
export const GOOGLE_WEB_CLIENT_ID = process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID ?? "";
export const GOOGLE_IOS_CLIENT_ID = process.env.EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID ?? "";
// Onde o botão já pode aparecer, ex.: "ios,android". A Apple recusa botão que
// não funciona: só entra na lista depois de testado no TestFlight (iPhone) ou
// no teste interno do Google Play (Android).
const GOOGLE_PLATFORMS_ENV: string = process.env.EXPO_PUBLIC_GOOGLE_SIGN_IN ?? "";
const GOOGLE_PLATFORMS = GOOGLE_PLATFORMS_ENV.split(",");

const hasGoogleIds =
	GOOGLE_WEB_CLIENT_ID !== "" && (Platform.OS !== "ios" || GOOGLE_IOS_CLIENT_ID !== "");

export const GOOGLE_SIGN_IN_ENABLED =
	Platform.OS !== "web" && hasGoogleIds && GOOGLE_PLATFORMS.includes(Platform.OS);
