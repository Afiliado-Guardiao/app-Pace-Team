import { useEffect } from "react";

import { useStore } from "@/store";

import { i18n } from "../config";

// Logado: o servidor fica sabendo a língua do app (vale também para quem
// nunca tocou na bandeirinha e usa a língua do iPhone)
export const useSyncLocale = (): void => {
	const userId = useStore((s) => s.user?.id ?? null);
	useEffect(() => {
		if (!userId) return;
		import("@/lib/supabase/locale")
			.then(({ saveMyLocale }) => saveMyLocale(i18n.language || "pt-BR"))
			.catch(() => undefined);
	}, [userId]);
};
