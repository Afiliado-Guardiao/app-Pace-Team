import { localize } from "@/i18n";

import {
	RANKING_RULES_TRANSLATIONS,
	RANKING_SCOPES_TRANSLATIONS,
	RANKING_TRANSLATIONS,
} from "./translations";

// Textos em português (base); as outras línguas ficam em translations.ts
export const RANKING_PT = {
	title: "Ranking",
	week: "Semana 42 · fecha em 2d 14h",
	rules: "Regras",
	city: "Sua cidade",
	worldTitle: "Ranking mundial em breve",
	worldBody: "Ativamos quando houver equipes suficientes em outros países.",
	rulesTitle: "Como pontuamos",
	rulesOk: "Entendi",
	weekPrefix: "Semana ",
	closesIn: " · fecha em ",
	emptyTitle: "Nenhuma equipe nesta categoria ainda",
	emptyBody:
		"Crie a sua equipe ou convide amigos: as primeiras corridas da semana já colocam vocês no ranking.",
	toMap: "Ver no mapa",
	// Ranking imersivo (trilha até o cume)
	map: {
		list: "Ver em lista",
		rules: "Como pontuamos",
		top: "Ir ao cume",
		mine: "Minha equipe",
		more: "equipes",
	},
	// Card da equipe selecionada no mapa
	card: {
		mine: "· sua equipe",
		top: "No cume da montanha.",
		open: "Ver equipe",
		missing: "Faltam",
		pts: "pts",
		toPass: "para passar",
	},
} as const;

export const RANKING_COPY = localize(RANKING_PT, RANKING_TRANSLATIONS);

// "Mundo" sai até existirem equipes em outros países (a Apple recusa itens "em breve")
// Ordem fixa: cidade, região, estado, país (a chave do backend sai da posição)
export const RANKING_SCOPES_PT = ["Cidade", "Região", "Estado", "País"] as const;

export const RANKING_SCOPES = localize(RANKING_SCOPES_PT, RANKING_SCOPES_TRANSLATIONS);
export const WORLD_SCOPE = "Mundo";

// Categorias do campeonato (2 x 2 = duplas). Equipe de outro tamanho ganha a
// categoria dela na lista.
export const RANKING_CATEGORIES = ["2", "3", "5", "10"] as const;

export const RANKING_RULES_PT = [
	{ icon: "footprints", text: "8 pts por km validado, até 20 km por corrida." },
	{ icon: "calendar", text: "Semana de segunda 00:00 a domingo 23:59." },
	{
		icon: "users",
		text: "Só equipes completas entram no campeonato, contra equipes do mesmo tamanho.",
	},
	{ icon: "shield-check", text: "Corridas passam por verificação de GPS, ritmo e sensores." },
] as const;

export const RANKING_RULES = localize(RANKING_RULES_PT, RANKING_RULES_TRANSLATIONS);
