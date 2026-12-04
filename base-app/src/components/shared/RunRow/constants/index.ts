import { localize } from "@/i18n";

import { RUN_ROW_STATUS_TRANSLATIONS, RUN_ROW_TRANSLATIONS } from "./translations";

// Textos em português (base); as outras línguas ficam em translations.ts
export const RUN_ROW_STATUS_PT = {
	valid: { tone: "success", label: "Validada" },
	pending: { tone: "warning", label: "Em análise" },
	invalid: { tone: "danger", label: "Não validada" },
} as const;

export const RUN_ROW_STATUS = localize(RUN_ROW_STATUS_PT, RUN_ROW_STATUS_TRANSLATIONS);

export const RUN_ROW_PT = {
	watch: " · Relógio",
	pts: "pts",
} as const;

export const RUN_ROW_COPY = localize(RUN_ROW_PT, RUN_ROW_TRANSLATIONS);
