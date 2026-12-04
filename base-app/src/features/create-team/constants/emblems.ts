import { localize } from "@/i18n";

import falcao from "../../../../assets/team-emblems/falcao.jpg";
import leao from "../../../../assets/team-emblems/leao.jpg";
import lobo from "../../../../assets/team-emblems/lobo.jpg";
import raposa from "../../../../assets/team-emblems/raposa.jpg";

import { TEAM_EMBLEMS_TRANSLATIONS } from "./translations";

// Emblemas prontos para quem não tem escudo nem foto da equipe.
// Nomes em português (base); as outras línguas ficam em translations.ts
export const TEAM_EMBLEMS_PT = [
	{ id: "raposa", name: "Raposa", source: raposa },
	{ id: "leao", name: "Leão", source: leao },
	{ id: "lobo", name: "Lobo", source: lobo },
	{ id: "falcao", name: "Falcão", source: falcao },
] as const;

export const TEAM_EMBLEMS = localize(TEAM_EMBLEMS_PT, TEAM_EMBLEMS_TRANSLATIONS);

export type ITeamEmblemId = (typeof TEAM_EMBLEMS)[number]["id"];
