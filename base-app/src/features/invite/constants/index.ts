import { localize } from "@/i18n";

import { INVITE_TRANSLATIONS } from "./translations";

// Textos em português (base); as outras línguas ficam em translations.ts
export const INVITE_PT = {
	title: "Convidar amigos",
	team: "Pace Sharks · 5 x 5",
	leftOne: " vaga restante",
	leftMany: " vagas restantes",
	full: "Equipe completa",
	copyLink: "Copiar link",
	whatsapp: "WhatsApp",
	search: "Buscar por nome ou @usuário",
	suggestions: "Sugestões",
	invites: "Convites",
	invite: "Convidar",
	isFull: "Cheio",
	joined: "Entrou na equipe",
	waiting: "Aguardando resposta",
	accepted: "Aceito",
	pending: "Pendente",
	sentTitle: "Convite enviado",
	sentMessage: " recebeu seu convite",
	copiedTitle: "Código copiado",
	copiedMessage: "Cole no grupo do time. No app: Equipe > Entrar em uma equipe.",
	shareA: "Bora correr com a ",
	shareB: " no PACE TEAM? No app, vá em Equipe > Entrar em uma equipe e use o código ",
	codeLabel: "Código: ",
	inTeam: "Já tem equipe",
	errorTitle: "Convite",
	noTeamTitle: "Você ainda não tem equipe",
	noTeamBody: "Crie uma equipe para convidar amigos.",
	nobody: "Nenhum atleta encontrado.",
} as const;

export const INVITE_COPY = localize(INVITE_PT, INVITE_TRANSLATIONS);

export const INVITE_LINK_BASE = "paceteam://invite/";
