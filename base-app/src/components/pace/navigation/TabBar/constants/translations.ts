import type { ICopyTranslations } from "@/i18n";

import type { PACE_TABS_PT } from "./index";

// Abas: mesmos itens, na mesma ordem (só o nome muda)
export const PACE_TABS_TRANSLATIONS: ICopyTranslations<typeof PACE_TABS_PT> = {
	"en-US": [
		{ label: "Home" },
		{ label: "Run" },
		{ label: "Ranking" },
		{ label: "Team" },
		{ label: "Profile" },
	],
	"es-ES": [
		{ label: "Inicio" },
		{ label: "Carrera" },
		{ label: "Clasificación" },
		{ label: "Equipo" },
		{ label: "Perfil" },
	],
	"fr-FR": [
		{ label: "Accueil" },
		{ label: "Course" },
		{ label: "Classement" },
		{ label: "Équipe" },
		{ label: "Profil" },
	],
	"de-DE": [
		{ label: "Start" },
		{ label: "Lauf" },
		{ label: "Rangliste" },
		{ label: "Team" },
		{ label: "Profil" },
	],
	"it-IT": [
		{ label: "Home" },
		{ label: "Corsa" },
		{ label: "Classifica" },
		{ label: "Squadra" },
		{ label: "Profilo" },
	],
};
