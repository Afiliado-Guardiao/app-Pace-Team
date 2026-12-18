import { localize, localizeWithAndroid } from "@/i18n";

import { SUBSCRIPTION_ANDROID } from "./android";
import {
	DELETE_TRANSLATIONS,
	EDIT_TRANSLATIONS,
	PERIOD_LABELS_TRANSLATIONS,
	PRIVACY_SWITCHES_TRANSLATIONS,
	PRIVACY_TRANSLATIONS,
	PROFILE_TRANSLATIONS,
	SUBSCRIPTION_TRANSLATIONS,
} from "./translations";

// Textos em português (base); as outras línguas ficam em translations.ts
export const PROFILE_PT = {
	buddy: "Seu Buddy",
	privacy: "Privacidade",
	settings: "Configurações",
	watch: "Relógio e Apple Saúde",
	watchAndroid: "Relógio e Health Connect",
	edit: "Editar perfil",
	runs: "Corridas",
	km: "Km",
	pace: "Pace",
	stats: "Estatísticas",
	medals: "Medalhas",
	seeAll: "Ver todas",
	activities: "Atividades",
	history: "Histórico",
	save: "Salvar",
	signOut: "Sair da conta",
	settingsBody: "Você pode entrar de novo quando quiser com o mesmo e-mail ou Apple.",
	close: "Fechar",
	deleteAccount: "Excluir conta",
	terms: "Termos de Uso",
	privacyPolicy: "Política de Privacidade",
	// Abas do período das estatísticas (os valores internos seguem "Semana"/"Mês")
	periodWeek: "Semana",
	periodMonth: "Mês",
	noTeam: "Sem equipe",
	noRuns: "Sua primeira corrida aparece aqui. Toque em Correr no trilho ao lado.",
	// Nome padrão de quem ainda não preencheu o perfil
	athlete: "Atleta",
	// Função na equipe (os dados chegam como "Capitão"/"Atleta")
	captain: "Capitão",
} as const;

export const PROFILE_COPY = localize(PROFILE_PT, PROFILE_TRANSLATIONS);

export const SUBSCRIPTION_PT = {
	title: "PACE TEAM PRO",
	teamPro: " é PRO",
	overLimit: "Sua equipe é PRO, mas as 10 vagas estão ocupadas",
	free: "Você está no Free. O app inteiro de corrida é grátis.",
	openPro: "Ver o PACE TEAM PRO",
	inactive: "Sem assinatura ativa",
	renews: "Ativa · renova em ",
	cancelled: "Cancelada · vale até ",
	manage: "Gerenciar assinatura",
	restore: "Restaurar compras",
	restored: { tone: "success", icon: "check-circle-2", title: "Assinatura restaurada" },
	nothing: {
		tone: "info",
		icon: "info",
		title: "Nenhuma assinatura encontrada",
		message: "Confira se está usando a mesma conta Apple da compra.",
	},
	error: { tone: "danger", icon: "alert-circle", title: "Não deu certo agora. Tente de novo." },
} as const;

export const SUBSCRIPTION_COPY = localizeWithAndroid(
	SUBSCRIPTION_PT,
	SUBSCRIPTION_TRANSLATIONS,
	SUBSCRIPTION_ANDROID,
);

export const EDIT_PT = {
	title: "Editar perfil",
	changePhoto: "Trocar foto",
	name: "Nome",
	namePlaceholder: "Seu nome",
	handle: "@usuário",
	handlePlaceholder: "ex.: ana.corre",
	handleHint: "Letras minúsculas, números, ponto ou _ (3 a 20)",
	city: "Cidade",
	state: "Estado",
	save: "Salvar",
	cancel: "Cancelar",
	nameMissing: "Digite seu nome (mínimo 2 letras).",
	handleInvalid: "Use de 3 a 20 letras minúsculas, números, ponto ou _.",
	handleTaken: "Esse @ já está em uso. Escolha outro.",
	saveError: "Não deu para salvar agora. Verifique a conexão e tente de novo.",
	saved: { tone: "success", icon: "check-circle-2", title: "Perfil atualizado" },
	previewSaved: { tone: "info", icon: "info", title: "Na prévia nada é salvo" },
	galleryDenied: {
		tone: "warning",
		icon: "image-off",
		title: "Sem acesso às fotos",
		message: "Libere o acesso em Ajustes › PACE TEAM › Fotos.",
	},
} as const;

export const EDIT_COPY = localize(EDIT_PT, EDIT_TRANSLATIONS);

export const PRIVACY_PT = {
	saved: { tone: "success", icon: "shield-check", title: "Privacidade salva" },
	error: { tone: "danger", icon: "alert-circle", title: "Não deu para salvar a privacidade" },
} as const;

export const PRIVACY_COPY = localize(PRIVACY_PT, PRIVACY_TRANSLATIONS);

export const DELETE_PT = {
	title: "Excluir conta?",
	body: "Isso apaga para sempre seu perfil, suas corridas, pontos, posts e fotos. Se você for capitão, a capitania passa para o integrante mais antigo. Não dá para desfazer.",
	confirm: "Excluir para sempre",
	cancel: "Cancelar",
	error: {
		tone: "danger",
		icon: "alert-circle",
		title: "Não deu para excluir agora. Tente de novo.",
	},
	preview: { tone: "info", icon: "info", title: "Na prévia a conta não é excluída" },
} as const;

export const DELETE_COPY = localize(DELETE_PT, DELETE_TRANSLATIONS);

// Valores internos do período (o texto na tela vem de PROFILE_COPY)
export const PERIODS = ["Semana", "Mês"] as const;

// Abas do período: valor interno + texto na língua atual (lido na hora de desenhar)
export const periodOptions = (): { value: string; label: string }[] => [
	{ value: PERIODS[0], label: PROFILE_COPY.periodWeek },
	{ value: PERIODS[1], label: PROFILE_COPY.periodMonth },
];

// Rótulos do gráfico: dias da semana (seg→dom) e semanas do mês
export const PERIOD_LABELS_PT = {
	Semana: ["S", "T", "Q", "Q", "S", "S", "D"],
	Mês: ["S1", "S2", "S3", "S4"],
} as const;

export const PERIOD_LABELS = localize(PERIOD_LABELS_PT, PERIOD_LABELS_TRANSLATIONS);

// Padrão do design para quem ainda não salvou a privacidade (igual ao banco)
export const DEFAULT_PRIVACY = {
	showCity: true,
	publicProfile: true,
	shareRoutes: false,
	hideRouteEnds: true,
};

export const PRIVACY_SWITCHES_PT = [
	{ key: "showCity", label: "Mostrar minha cidade" },
	{ key: "publicProfile", label: "Perfil visível fora da equipe" },
] as const;

export const PRIVACY_SWITCHES = localize(PRIVACY_SWITCHES_PT, PRIVACY_SWITCHES_TRANSLATIONS);
// (Percursos: sempre aparecem para a equipe e só como desenho fora dela; as
// chaves shareRoutes/hideRouteEnds ficam em DEFAULT_PRIVACY só por
// compatibilidade com perfis antigos.)
