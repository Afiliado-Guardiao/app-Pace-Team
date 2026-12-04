import { useEffect, useState } from "react";

import { i18n } from "../config";

// A língua atual, que muda quando o atleta escolhe outra bandeira. Usada como
// chave do app: ao trocar, todas as telas são desenhadas de novo na língua nova.
export const useLocaleKey = (): string => {
	const [locale, setLocale] = useState(i18n.language || "pt-BR");
	useEffect(() => {
		const onChange = (lng: string): void => {
			setLocale(lng);
		};
		i18n.on("languageChanged", onChange);
		return () => {
			i18n.off("languageChanged", onChange);
		};
	}, []);
	return locale;
};
