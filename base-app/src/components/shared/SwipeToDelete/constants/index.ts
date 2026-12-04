import { localize } from "@/i18n";

import { SWIPE_DELETE_TRANSLATIONS } from "./translations";

// Textos em português (base); as outras línguas ficam em translations.ts
export const SWIPE_DELETE_PT = { remove: "Excluir corrida", close: "Fechar" } as const;

export const SWIPE_DELETE_COPY = localize(SWIPE_DELETE_PT, SWIPE_DELETE_TRANSLATIONS);
