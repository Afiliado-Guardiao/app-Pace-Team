import { localize } from "@/i18n";

import { CREATE_TEAM_TRANSLATIONS } from "./translations";

// Textos em português (base); as outras línguas ficam em translations.ts
export const CREATE_TEAM_PT = {
	title: "Criar equipe",
	editTitle: "Editar equipe",
	editSubmit: "Salvar alterações",
	country: "País",
	otherCity: "Digite o nome da cidade",
	otherRegion: "Digite a região",
	cityMissing: "Escolha a cidade da equipe (ou digite em Outra).",
	duo: "Dupla",
	otherSize: "Outra",
	otherSizeLabel: "Quantidade de integrantes",
	logo: "Logo",
	logoHint: "Escolha um emblema pronto ou envie o escudo do time (quadrado, mínimo 512 px).",
	logoSheetTitle: "Logo da equipe",
	logoEmblems: "Escolha um emblema",
	logoCamera: "Foto",
	logoGallery: "Galeria",
	logoDenied: "Libere o acesso às fotos em Ajustes › PACE TEAM › Fotos.",
	name: "Nome da equipe",
	city: "Cidade",
	region: "Região",
	category: "Categoria",
	members: " integrantes",
	captain: "Capitão",
	preview: "Prévia",
	fallbackName: "Sua equipe",
	fallbackAvatar: "Equipe",
	preparing: "Em preparação",
	progressNote: " integrantes. A equipe entra no campeonato oficial quando estiver completa.",
	submit: "Criar e convidar",
	leaveTitle: (current: string) => `Você já está na equipe ${current}`,
	leaveBody: (current: string) =>
		`Quer sair da ${current} para abrir a nova? Se você é o capitão, o integrante mais antigo assume. Se ninguém sobrar, a equipe é apagada.`,
	leaveConfirm: "Sair e criar a nova",
	leaveCancel: (current: string) => `Ficar na ${current}`,
	nameMissing: "Dê um nome para a equipe (pelo menos 2 letras).",
	namePlaceholder: "Ex.: Pace Sharks",
} as const;

export const CREATE_TEAM_COPY = localize(CREATE_TEAM_PT, CREATE_TEAM_TRANSLATIONS);

// 2 = dupla (casal, amigos); a cidade e a região vêm de @/lib/pace (places)
export const SIZE_OPTIONS = ["2", "3", "5", "10"] as const;
// "Outra": a pessoa escolhe qualquer número de 2 a 50. É função para o
// rótulo sair na língua escolhida na hora de desenhar
export const MIN_TEAM_SIZE = 2;
export const MAX_TEAM_SIZE = 50;
export const OTHER_SIZE_OPTIONS = (): { value: string; label: string }[] =>
	Array.from({ length: MAX_TEAM_SIZE - MIN_TEAM_SIZE + 1 }, (_, i) => ({
		value: String(i + MIN_TEAM_SIZE),
		label: `${String(i + MIN_TEAM_SIZE)}${CREATE_TEAM_COPY.members}`,
	}));
// Só o capitão entrou até agora
export const JOINED = 1;
