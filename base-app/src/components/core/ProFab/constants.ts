import { localize } from "@/i18n";

// Os 3 recursos do PACE TEAM PRO que o botão do Buddy abre
export type IProFeatureId = "ai" | "studio" | "analytics" | "hydration";

export const PRO_FAB_ITEMS: readonly { id: IProFeatureId; icon: string; label: string }[] = [
	{ id: "ai", icon: "sparkles", label: "PACE AI" },
	{ id: "studio", icon: "palette", label: "BUDDY STUDIO" },
	{ id: "analytics", icon: "chart-column", label: "TEAM ANALYTICS" },
	{ id: "hydration", icon: "droplets", label: "PACE HYDRATION" },
];

// Textos em português (base); as outras línguas logo abaixo
export const PRO_FAB_PT = {
	open: "PACE TEAM PRO",
	close: "Fechar PACE TEAM PRO",
} as const;

export const PRO_FAB_COPY = localize(PRO_FAB_PT, {
	"en-US": { close: "Close PACE TEAM PRO" },
	"es-ES": { close: "Cerrar PACE TEAM PRO" },
	"fr-FR": { close: "Fermer PACE TEAM PRO" },
	"de-DE": { close: "PACE TEAM PRO schließen" },
	"it-IT": { close: "Chiudi PACE TEAM PRO" },
});
