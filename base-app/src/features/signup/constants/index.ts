import { localize } from "@/i18n";

import { SIGNUP_TOASTS_TRANSLATIONS, SIGNUP_TRANSLATIONS } from "./translations";

// Textos em português (base); as outras línguas ficam em translations.ts
export const SIGNUP_PT = {
	title: "Criar conta",
	photoTitle: "Foto de perfil",
	photoHint: "Opcional · aparece para sua equipe",
	name: "Nome completo",
	email: "E-mail",
	emailPlaceholder: "voce@email.com",
	password: "Senha",
	passwordHint: "Mínimo de 8 caracteres",
	birthday: "Data de nascimento",
	birthdayPlaceholder: "dd/mm/aaaa",
	birthdayHint: "Necessária para as regras de participação (16+)",
	city: "Cidade",
	state: "Estado",
	termsStart: "Li e aceito os ",
	terms: "Termos de Uso",
	and: " e a ",
	privacy: "Política de Privacidade",
	submit: "Criar conta",
	locationNote: "Pediremos acesso à localização só quando você iniciar sua primeira corrida.",
	// Rótulo de acessibilidade da caixa de aceite
	acceptLabel: "Aceito os Termos de Uso e a Política de Privacidade",
	// Erros do formulário (validation/index.ts)
	nameShort: "Digite seu nome.",
	emailInvalid: "Digite um e-mail válido.",
	passwordShort: "A senha precisa ter pelo menos 8 caracteres.",
	birthdayFormat: "Use o formato dd/mm/aaaa.",
	birthdayAge: "É preciso ter 16 anos ou mais.",
} as const;

export const SIGNUP_COPY = localize(SIGNUP_PT, SIGNUP_TRANSLATIONS);

// Listas compartilhadas com o "Editar perfil" (ficam em @/lib/pace)
export { CITIES, STATES } from "@/lib/pace";

export const SIGNUP_TOASTS_PT = {
	photoDenied: {
		tone: "warning",
		title: "Sem acesso às fotos",
		message:
			"Libere o acesso em Ajustes › PACE TEAM › Fotos, ou adicione a foto depois pelo Perfil.",
	},
	error: { tone: "danger", title: "Não deu para criar a conta" },
} as const;

export const SIGNUP_TOASTS = localize(SIGNUP_TOASTS_PT, SIGNUP_TOASTS_TRANSLATIONS);
