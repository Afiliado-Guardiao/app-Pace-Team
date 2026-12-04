import { supabase } from "./client";

// Guarda no perfil a língua escolhida na bandeirinha: os avisos do celular e a
// PACE AI respondem nela. Sem login (ou sem internet), fica para a próxima.
export async function saveMyLocale(locale: string): Promise<void> {
	const {
		data: { session },
	} = await supabase.auth.getSession();
	const id = session?.user.id;
	if (!id || session.user.is_anonymous === true) return;
	const { error } = await supabase.from("profiles").update({ locale }).eq("id", id);
	if (error) throw error;
}
