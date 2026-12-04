import { z } from "zod";

import { LOGIN_COPY } from "../constants";

// O esquema é montado na hora de validar: as mensagens saem na língua escolhida
export const loginSchema = () =>
	z.object({
		email: z.string().trim().email(LOGIN_COPY.emailInvalid),
		password: z.string().min(1, LOGIN_COPY.passwordEmpty),
	});

export type ILoginForm = z.infer<ReturnType<typeof loginSchema>>;
export type ILoginErrors = Partial<Record<keyof ILoginForm, string>>;

export const validateLogin = (form: ILoginForm): ILoginErrors => {
	const result = loginSchema().safeParse(form);
	if (result.success) return {};
	const errors: ILoginErrors = {};
	for (const issue of result.error.issues) {
		const key = issue.path[0] as keyof ILoginForm;
		errors[key] ??= issue.message;
	}
	return errors;
};
