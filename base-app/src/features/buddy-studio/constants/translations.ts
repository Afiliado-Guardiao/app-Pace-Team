import type { ICopyTranslations } from "@/i18n";

import type { STUDIO_PT, STUDIO_TABS_PT, STUDIO_TOASTS_PT } from "./index";

export const STUDIO_TABS_TRANSLATIONS: ICopyTranslations<typeof STUDIO_TABS_PT> = {
	"en-US": [{ label: "Colors" }, { label: "Accessories" }, { label: "Effects" }],
	"es-ES": [{ label: "Colores" }, { label: "Accesorios" }, { label: "Efectos" }],
	"fr-FR": [{ label: "Couleurs" }, { label: "Accessoires" }, { label: "Effets" }],
	"de-DE": [{ label: "Farben" }, { label: "Accessoires" }, { label: "Effekte" }],
	"it-IT": [{ label: "Colori" }, { label: "Accessori" }, { label: "Effetti" }],
};

export const STUDIO_TRANSLATIONS: ICopyTranslations<typeof STUDIO_PT> = {
	"en-US": {
		tagline: "Make your Buddy look like you.",
		none: "None",
		mine: "My look",
		apply: "Apply to my Buddy",
		applied: "Applied",
		reset: "Back to my earned look",
		tryHint: "Tap to try it on. Nothing changes until you apply.",
		fair: "Everything you earn by running stays yours and free. Studio is just style, no advantage in the ranking.",
		effectHint: {
			faiscas: "Orange sparks around",
			estrelas: "Twinkling stars",
			aura: "Orange glow around",
		},
	},
	"es-ES": {
		tagline: "Deja tu Buddy a tu estilo.",
		none: "Ninguno",
		mine: "Mi look",
		apply: "Aplicar a mi Buddy",
		applied: "Aplicado",
		reset: "Volver al look conseguido",
		tryHint: "Toca para probar. Nada cambia hasta que lo apliques.",
		fair: "Todo lo que consigues corriendo sigue siendo tuyo y gratis. El Studio es solo estilo, sin ventaja en la clasificación.",
		effectHint: {
			faiscas: "Chispas naranjas alrededor",
			estrelas: "Estrellitas brillando",
			aura: "Brillo naranja alrededor",
		},
	},
	"fr-FR": {
		tagline: "Donnez à votre Buddy votre style.",
		none: "Aucun",
		mine: "Mon look",
		apply: "Appliquer à mon Buddy",
		applied: "Appliqué",
		reset: "Revenir au look gagné",
		tryHint: "Touchez pour essayer. Rien ne change tant que vous n'appliquez pas.",
		fair: "Tout ce que vous gagnez en courant reste à vous et gratuit. Le Studio, c'est juste du style, sans avantage au classement.",
		effectHint: {
			faiscas: "Étincelles orange autour",
			estrelas: "Petites étoiles scintillantes",
			aura: "Halo orange autour",
		},
	},
	"de-DE": {
		tagline: "Gib deinem Buddy deinen Style.",
		none: "Keins",
		mine: "Mein Look",
		apply: "Auf meinen Buddy anwenden",
		applied: "Angewendet",
		reset: "Zurück zum verdienten Look",
		tryHint: "Tippe zum Ausprobieren. Nichts ändert sich, bis du es anwendest.",
		fair: "Alles, was du dir erläufst, bleibt deins und kostenlos. Das Studio ist nur Style, kein Vorteil in der Rangliste.",
		effectHint: {
			faiscas: "Orange Funken rundherum",
			estrelas: "Funkelnde Sternchen",
			aura: "Oranges Leuchten rundherum",
		},
	},
	"it-IT": {
		tagline: "Rendi il tuo Buddy a tua immagine.",
		none: "Nessuno",
		mine: "Il mio look",
		apply: "Applica al mio Buddy",
		applied: "Applicato",
		reset: "Torna al look conquistato",
		tryHint: "Tocca per provare. Non cambia nulla finché non applichi.",
		fair: "Tutto ciò che conquisti correndo resta tuo e gratis. Lo Studio è solo stile, nessun vantaggio in classifica.",
		effectHint: {
			faiscas: "Scintille arancioni intorno",
			estrelas: "Stelline scintillanti",
			aura: "Bagliore arancione intorno",
		},
	},
};

export const STUDIO_TOASTS_TRANSLATIONS: ICopyTranslations<typeof STUDIO_TOASTS_PT> = {
	"en-US": {
		applied: { title: "Buddy updated!", message: "The new look is already in the app." },
		reset: { title: "Earned look restored" },
	},
	"es-ES": {
		applied: { title: "¡Buddy actualizado!", message: "El nuevo look ya está en la app." },
		reset: { title: "Look conseguido de vuelta" },
	},
	"fr-FR": {
		applied: { title: "Buddy mis à jour !", message: "Le nouveau look est déjà dans l'app." },
		reset: { title: "Look gagné rétabli" },
	},
	"de-DE": {
		applied: { title: "Buddy aktualisiert!", message: "Der neue Look ist schon in der App." },
		reset: { title: "Verdienter Look zurück" },
	},
	"it-IT": {
		applied: { title: "Buddy aggiornato!", message: "Il nuovo look è già nell'app." },
		reset: { title: "Look conquistato ripristinato" },
	},
};
