import { localize } from "@/i18n";

import { LOGIN_TOASTS_TRANSLATIONS, LOGIN_TRANSLATIONS, RESET_TRANSLATIONS } from "./translations";

// Textos em português (base); as outras línguas ficam em translations.ts
export const LOGIN_PT = {
	title: "Bem-vindo de volta",
	subtitle: "Seu time está esperando por você.",
	email: "E-mail",
	password: "Senha",
	forgot: "Esqueci minha senha",
	submit: "Entrar",
	divider: "ou continue com",
	apple: "Apple",
	google: "Google",
	newHere: "Novo por aqui? ",
	createAccount: "Criar conta",
	// Erros do formulário (validation/index.ts)
	emailInvalid: "Digite um e-mail válido.",
	passwordEmpty: "Digite sua senha.",
} as const;

export const LOGIN_COPY = localize(LOGIN_PT, LOGIN_TRANSLATIONS);

// "Esqueci minha senha" com código de 6 dígitos (sem precisar de link)
export const RESET_PT = {
	title: "Redefinir senha",
	emailBody: "Vamos mandar um código de 6 dígitos para o seu e-mail.",
	email: "E-mail",
	send: "Enviar código",
	codeSentTo: "Digite o código que enviamos para ",
	code: "Código",
	codePlaceholder: "000000",
	newPassword: "Nova senha",
	passwordHint: "Mínimo de 8 caracteres",
	confirm: "Salvar nova senha",
	resend: "Reenviar código",
	emailInvalid: "Digite um e-mail válido.",
	codeInvalid: "Digite os 6 dígitos do código.",
	passwordShort: "A senha precisa ter pelo menos 8 caracteres.",
} as const;

export const RESET_COPY = localize(RESET_PT, RESET_TRANSLATIONS);

export const LOGIN_TOASTS_PT = {
	appleError: { tone: "danger", title: "Não deu para entrar com Apple" },
	appleUnavailable: {
		tone: "info",
		title: "Login com Apple",
		message: "Disponível no app instalado no iPhone. Use e-mail e senha por enquanto.",
	},
	google: {
		tone: "warning",
		title: "Não deu para entrar com Google",
		message: "Tente de novo ou use e-mail e senha.",
	},
} as const;

export const LOGIN_TOASTS = localize(LOGIN_TOASTS_PT, LOGIN_TOASTS_TRANSLATIONS);
