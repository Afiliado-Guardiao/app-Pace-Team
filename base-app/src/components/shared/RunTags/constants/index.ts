import { localize } from "@/i18n";

import { RUN_TAGS_TRANSLATIONS } from "./translations";

// Textos em português (base); as outras línguas ficam em translations.ts
export const RUN_TAGS_PT = { treadmill: "Esteira", proof: "Comprovada ✓" } as const;

export const RUN_TAGS_COPY = localize(RUN_TAGS_PT, RUN_TAGS_TRANSLATIONS);
