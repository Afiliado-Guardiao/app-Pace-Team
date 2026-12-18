import { IAndroidCopy } from "@/i18n";

import type { SUBSCRIPTION_PT } from "./index";

// Android: "Restaurar compras" procura na conta Google (no iPhone nada muda)
export const SUBSCRIPTION_ANDROID: IAndroidCopy<typeof SUBSCRIPTION_PT> = {
	pt: { nothing: { message: "Confira se está usando a mesma conta Google da compra." } },
	translations: {
		"en-US": {
			nothing: { message: "Make sure you're using the same Google account you bought with." },
		},
		"es-ES": { nothing: { message: "Comprueba que usas la misma cuenta de Google de la compra." } },
		"fr-FR": {
			nothing: { message: "Vérifiez que vous utilisez le même compte Google que pour l'achat." },
		},
		"de-DE": { nothing: { message: "Prüfe, ob du dasselbe Google-Konto wie beim Kauf nutzt." } },
		"it-IT": { nothing: { message: "Controlla di usare lo stesso account Google dell'acquisto." } },
	},
};
