import type { ICopyTranslations } from "@/i18n";

import type { PACE_UI_PT } from "./index";

export const PACE_UI_TRANSLATIONS: ICopyTranslations<typeof PACE_UI_PT> = {
	"en-US": {
		close: "Close",
		back: "Back",
		showPassword: "Show password",
		demo: "Sample data",
		you: "YOU",
		pointsUnit: " pts",
		place: (n, name) => `#${String(n)} ${name}`,
	},
	"es-ES": {
		close: "Cerrar",
		back: "Volver",
		showPassword: "Mostrar contraseña",
		demo: "Datos de ejemplo",
		you: "TÚ",
		pointsUnit: " pts",
		place: (n, name) => `${String(n)}.º ${name}`,
	},
	"fr-FR": {
		close: "Fermer",
		back: "Retour",
		showPassword: "Afficher le mot de passe",
		demo: "Données d'exemple",
		you: "VOUS",
		pointsUnit: " pts",
		place: (n, name) => `${n === 1 ? "1er" : `${String(n)}e`} ${name}`,
	},
	"de-DE": {
		close: "Schließen",
		back: "Zurück",
		showPassword: "Passwort anzeigen",
		demo: "Beispieldaten",
		you: "DU",
		pointsUnit: " Pkt.",
		place: (n, name) => `${String(n)}. ${name}`,
	},
	"it-IT": {
		close: "Chiudi",
		back: "Indietro",
		showPassword: "Mostra password",
		demo: "Dati di esempio",
		you: "TU",
		pointsUnit: " pt",
		place: (n, name) => `${String(n)}º ${name}`,
	},
};
