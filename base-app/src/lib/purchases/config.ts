import { Platform } from "react-native";

import { IS_PREVIEW } from "@/constants/preview";

// Chaves PÚBLICAS do SDK do RevenueCat, em RevenueCat › Project settings ›
// API keys. Podem ir no app (não são segredo): "appl_…" (iOS) e "goog_…" (Android).
export const REVENUECAT_IOS_KEY = process.env.EXPO_PUBLIC_REVENUECAT_IOS_KEY ?? "";
export const REVENUECAT_ANDROID_KEY = process.env.EXPO_PUBLIC_REVENUECAT_ANDROID_KEY ?? "";

// Chave da loja deste celular (App Store no iPhone, Google Play no Android)
export const REVENUECAT_KEY =
	Platform.OS === "ios" ? REVENUECAT_IOS_KEY : Platform.OS === "android" ? REVENUECAT_ANDROID_KEY : "";

// Entitlement que os dois planos liberam (RevenueCat › Entitlements)
export const PREMIUM_ENTITLEMENT = "premium";

export const IS_PURCHASES_ENABLED = REVENUECAT_KEY !== "" && !IS_PREVIEW;

// Sem a assinatura ligada, o app abre liberado só no desenvolvimento e na
// prévia web. No Android de verdade sem a chave da Google Play o Team Pro fica
// FECHADO: um build Android nunca dá o Pro de graça por esquecimento.
export const IS_LOCKED_WITHOUT_PURCHASES = Platform.OS === "android" && !IS_PREVIEW;
