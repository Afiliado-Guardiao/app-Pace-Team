import { localize } from "@/i18n";

import { AUTH_ERRORS_TRANSLATIONS } from "./translations";

// Mensagens do Supabase Auth traduzidas para o tom do PACE TEAM.
// Textos em português (base); as outras línguas ficam em translations.ts
export const AUTH_ERRORS_PT = {
	invalidLogin: "E-mail ou senha incorretos.",
	notConfirmed: "Confirme seu e-mail antes de entrar.",
	alreadyRegistered: "Esse e-mail já tem conta. Tente entrar.",
	weakPassword: "A senha precisa ter pelo menos 8 caracteres.",
	tooMany: "Muitas tentativas. Espere um pouco e tente de novo.",
	network: "Sem conexão. Verifique a internet e tente de novo.",
	badCode: "Código inválido ou vencido. Peça um novo código.",
	samePassword: "Use uma senha diferente da anterior.",
	fallback: "Não deu certo agora. Tente de novo em instantes.",
} as const;

const AUTH_ERRORS = localize(AUTH_ERRORS_PT, AUTH_ERRORS_TRANSLATIONS);

type IAuthErrorKey = keyof typeof AUTH_ERRORS_PT;

const MESSAGES: { match: RegExp; key: IAuthErrorKey }[] = [
	{ match: /invalid login credentials/i, key: "invalidLogin" },
	{ match: /email not confirmed/i, key: "notConfirmed" },
	{
		match: /already registered|already been registered|user already exists/i,
		key: "alreadyRegistered",
	},
	{ match: /password should be at least/i, key: "weakPassword" },
	{ match: /rate limit|too many/i, key: "tooMany" },
	{ match: /network|fetch/i, key: "network" },
	{ match: /token has expired|invalid token|otp|expired/i, key: "badCode" },
	{ match: /should be different|same password/i, key: "samePassword" },
];

export const authErrorMessage = (error: unknown): string => {
	const message = error instanceof Error ? error.message : String(error);
	const key = MESSAGES.find((item) => item.match.test(message))?.key ?? "fallback";
	return AUTH_ERRORS[key];
};
