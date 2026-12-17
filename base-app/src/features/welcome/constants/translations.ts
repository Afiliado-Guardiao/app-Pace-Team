import type { ICopyTranslations } from "@/i18n";

import type { WELCOME_PT, WELCOME_TOASTS_PT } from "./index";

export const WELCOME_TRANSLATIONS: ICopyTranslations<typeof WELCOME_PT> = {
	"en-US": {
		slogan: "Run together. Climb the ranking.",
		title: "Your run earns points for your team",
		termsStart: "By continuing, you accept the ",
		terms: "Terms of Use",
		and: " and the ",
		privacy: "Privacy Policy",
		termsEnd:
			". The camera and gallery are only used when you choose to take or send a photo, and we ask for your permission first.",
		apple: "Continue with Apple",
		google: "Continue with Google",
		email: "Sign in with email and password",
		catalog: "PACE catalog (dev)",
	},
	"es-ES": {
		slogan: "Corre en equipo. Sube en la clasificación.",
		title: "Tu carrera suma puntos para tu equipo",
		termsStart: "Al continuar, aceptas los ",
		terms: "Términos de uso",
		and: " y la ",
		privacy: "Política de privacidad",
		termsEnd:
			". La cámara y la galería solo se usan cuando eliges sacar o enviar una foto, y antes te pedimos permiso.",
		apple: "Continuar con Apple",
		google: "Continuar con Google",
		email: "Entrar con correo y contraseña",
		catalog: "Catálogo PACE (dev)",
	},
	"fr-FR": {
		slogan: "Courez ensemble. Grimpez au classement.",
		title: "Votre course rapporte des points à votre équipe",
		termsStart: "En continuant, vous acceptez les ",
		terms: "Conditions d'utilisation",
		and: " et la ",
		privacy: "Politique de confidentialité",
		termsEnd:
			". L'appareil photo et la galerie ne sont utilisés que lorsque vous choisissez de prendre ou d'envoyer une photo, et nous vous demandons votre autorisation avant.",
		apple: "Continuer avec Apple",
		google: "Continuer avec Google",
		email: "Se connecter avec e-mail et mot de passe",
		catalog: "Catalogue PACE (dev)",
	},
	"de-DE": {
		slogan: "Lauft zusammen. Steigt in der Rangliste auf.",
		title: "Dein Lauf bringt deinem Team Punkte",
		termsStart: "Wenn du fortfährst, akzeptierst du die ",
		terms: "Nutzungsbedingungen",
		and: " und die ",
		privacy: "Datenschutzerklärung",
		termsEnd:
			". Kamera und Galerie werden nur genutzt, wenn du ein Foto aufnehmen oder senden willst, und wir fragen vorher nach deiner Erlaubnis.",
		apple: "Mit Apple fortfahren",
		google: "Mit Google fortfahren",
		email: "Mit E-Mail und Passwort anmelden",
		catalog: "PACE-Katalog (dev)",
	},
	"it-IT": {
		slogan: "Corri insieme. Scala la classifica.",
		title: "La tua corsa vale punti per la tua squadra",
		termsStart: "Continuando, accetti i ",
		terms: "Termini di utilizzo",
		and: " e l'",
		privacy: "Informativa sulla privacy",
		termsEnd:
			". La fotocamera e la galleria vengono usate solo quando scegli di scattare o inviare una foto, e prima ti chiediamo il permesso.",
		apple: "Continua con Apple",
		google: "Continua con Google",
		email: "Accedi con e-mail e password",
		catalog: "Catalogo PACE (dev)",
	},
};

export const WELCOME_TOASTS_TRANSLATIONS: ICopyTranslations<typeof WELCOME_TOASTS_PT> = {
	"en-US": {
		appleUnavailable: {
			title: "Sign in with Apple",
			message: "Available in the app installed on iPhone. Use email and password for now.",
		},
		appleError: {
			title: "Couldn't sign in with Apple",
			message: "Try again or use email and password.",
		},
		google: {
			title: "Couldn't sign in with Google",
			message: "Try again or use email and password.",
		},
	},
	"es-ES": {
		appleUnavailable: {
			title: "Iniciar sesión con Apple",
			message: "Disponible en la app instalada en el iPhone. Usa correo y contraseña por ahora.",
		},
		appleError: {
			title: "No se pudo entrar con Apple",
			message: "Inténtalo de nuevo o usa correo y contraseña.",
		},
		google: {
			title: "No se pudo entrar con Google",
			message: "Inténtalo de nuevo o usa correo y contraseña.",
		},
	},
	"fr-FR": {
		appleUnavailable: {
			title: "Connexion avec Apple",
			message:
				"Disponible dans l'app installée sur iPhone. Utilisez e-mail et mot de passe pour l'instant.",
		},
		appleError: {
			title: "Impossible de se connecter avec Apple",
			message: "Réessayez ou utilisez e-mail et mot de passe.",
		},
		google: {
			title: "Impossible de se connecter avec Google",
			message: "Réessayez ou utilisez e-mail et mot de passe.",
		},
	},
	"de-DE": {
		appleUnavailable: {
			title: "Mit Apple anmelden",
			message:
				"Verfügbar in der installierten App auf dem iPhone. Nutze vorerst E-Mail und Passwort.",
		},
		appleError: {
			title: "Anmeldung mit Apple fehlgeschlagen",
			message: "Versuch es noch mal oder nutze E-Mail und Passwort.",
		},
		google: {
			title: "Anmeldung mit Google fehlgeschlagen",
			message: "Versuche es erneut oder nutze E-Mail und Passwort.",
		},
	},
	"it-IT": {
		appleUnavailable: {
			title: "Accedi con Apple",
			message: "Disponibile nell'app installata su iPhone. Per ora usa e-mail e password.",
		},
		appleError: {
			title: "Non è stato possibile accedere con Apple",
			message: "Riprova o usa e-mail e password.",
		},
		google: {
			title: "Impossibile accedere con Google",
			message: "Riprova o usa e-mail e password.",
		},
	},
};
