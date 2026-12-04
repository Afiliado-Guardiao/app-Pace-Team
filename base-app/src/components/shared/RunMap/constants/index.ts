import { localize } from "@/i18n";

import { RUN_MAP_TRANSLATIONS } from "./translations";

// Textos em português (base); as outras línguas ficam em translations.ts
export const RUN_MAP_PT = { you: "Você" } as const;

export const RUN_MAP_COPY = localize(RUN_MAP_PT, RUN_MAP_TRANSLATIONS);
