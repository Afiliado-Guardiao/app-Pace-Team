import type { ICopyTranslations } from "@/i18n";

import type { SPLASH_PT } from "./styles";

export const SPLASH_TRANSLATIONS: ICopyTranslations<typeof SPLASH_PT> = {
	"en-US": { skip: "Skip intro", loading: "Loading…" },
	"es-ES": { skip: "Saltar intro", loading: "Cargando…" },
	"fr-FR": { skip: "Passer l'intro", loading: "Chargement…" },
	"de-DE": { skip: "Intro überspringen", loading: "Wird geladen…" },
	"it-IT": { skip: "Salta intro", loading: "Caricamento…" },
};
