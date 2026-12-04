import type { ICopyTranslations } from "@/i18n";

import type { RUN_ROW_PT, RUN_ROW_STATUS_PT } from "./index";

export const RUN_ROW_STATUS_TRANSLATIONS: ICopyTranslations<typeof RUN_ROW_STATUS_PT> = {
	"en-US": {
		valid: { label: "Verified" },
		pending: { label: "Under review" },
		invalid: { label: "Invalid" },
	},
	"es-ES": {
		valid: { label: "Validada" },
		pending: { label: "En revisión" },
		invalid: { label: "No válida" },
	},
	"fr-FR": {
		valid: { label: "Validée" },
		pending: { label: "En vérification" },
		invalid: { label: "Invalide" },
	},
	"de-DE": {
		valid: { label: "Gültig" },
		pending: { label: "In Prüfung" },
		invalid: { label: "Ungültig" },
	},
	"it-IT": {
		valid: { label: "Valida" },
		pending: { label: "In verifica" },
		invalid: { label: "Non valida" },
	},
};

export const RUN_ROW_TRANSLATIONS: ICopyTranslations<typeof RUN_ROW_PT> = {
	"en-US": { watch: " · Watch", pts: "pts" },
	"es-ES": { watch: " · Reloj", pts: "pts" },
	"fr-FR": { watch: " · Montre", pts: "pts" },
	"de-DE": { watch: " · Uhr", pts: "Pkt." },
	"it-IT": { watch: " · Orologio", pts: "pt" },
};
