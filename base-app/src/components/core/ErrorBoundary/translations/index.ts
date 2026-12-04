export type IErrorBoundaryLocale = "pt-BR" | "en-US" | "es-ES" | "fr-FR" | "de-DE" | "it-IT";

export interface IErrorBoundaryTranslation {
	title: string;
	message: string;
	button: string;
}

export const errorBoundaryTranslations: Record<IErrorBoundaryLocale, IErrorBoundaryTranslation> = {
	"pt-BR": {
		title: "Oops! Algo deu errado",
		message: "Ocorreu um erro inesperado. Por favor, tente novamente.",
		button: "Tentar Novamente",
	},
	"en-US": {
		title: "Oops! Something went wrong",
		message: "An unexpected error occurred. Please try again.",
		button: "Try Again",
	},
	"es-ES": {
		title: "¡Ups! Algo salió mal",
		message: "Ocurrió un error inesperado. Por favor, intenta de nuevo.",
		button: "Reintentar",
	},
	"fr-FR": {
		title: "Oups ! Un problème est survenu",
		message: "Une erreur inattendue s'est produite. Veuillez réessayer.",
		button: "Réessayer",
	},
	"de-DE": {
		title: "Hoppla! Etwas ist schiefgelaufen",
		message: "Ein unerwarteter Fehler ist aufgetreten. Bitte versuch es noch mal.",
		button: "Erneut versuchen",
	},
	"it-IT": {
		title: "Ops! Qualcosa è andato storto",
		message: "Si è verificato un errore imprevisto. Riprova.",
		button: "Riprova",
	},
};
