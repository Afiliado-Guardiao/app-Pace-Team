import { IAndroidCopy } from "@/i18n";

import type { PRO_PT, PRO_TOASTS_PT } from "./index";

// Android: a compra é pela Google Play (no iPhone nada disso é usado).
// No Android a assinatura pode ser cancelada até a data de renovação.
export const PRO_ANDROID: IAndroidCopy<typeof PRO_PT> = {
	pt: {
		confirming: "Confirmando com a Google Play…",
		legal:
			"A cobrança é feita na sua conta Google ao confirmar a compra. A assinatura libera o Team Pro para até 10 integrantes da equipe de quem assina e renova automaticamente pelo mesmo valor, a menos que seja cancelada antes da data de renovação. Cancele quando quiser na Play Store › Pagamentos e assinaturas › Assinaturas.",
		doneBody:
			"A Google Play confirmou. Os integrantes da equipe já podem usar o PACE AI, o Buddy Studio, o Team Analytics e o PACE Hydration.",
	},
	translations: {
		"en-US": {
			confirming: "Confirming with Google Play…",
			legal:
				"Payment is charged to your Google account when you confirm the purchase. The subscription unlocks Team Pro for up to 10 members of the subscriber's team and renews automatically at the same price unless canceled before the renewal date. Cancel anytime in the Play Store › Payments & subscriptions › Subscriptions.",
			doneBody:
				"Google Play confirmed it. Team members can now use PACE AI, Buddy Studio, Team Analytics and PACE Hydration.",
		},
		"es-ES": {
			confirming: "Confirmando con Google Play…",
			legal:
				"El cargo se realiza en tu cuenta de Google al confirmar la compra. La suscripción desbloquea Team Pro para hasta 10 miembros del equipo de quien se suscribe y se renueva automáticamente por el mismo precio, salvo que se cancele antes de la fecha de renovación. Cancela cuando quieras en Play Store › Pagos y suscripciones › Suscripciones.",
			doneBody:
				"Google Play lo confirmó. Los miembros del equipo ya pueden usar PACE AI, Buddy Studio, Team Analytics y PACE Hydration.",
		},
		"fr-FR": {
			confirming: "Confirmation avec Google Play…",
			legal:
				"Le paiement est débité sur votre compte Google à la confirmation de l'achat. L'abonnement débloque Team Pro pour jusqu'à 10 membres de l'équipe de l'abonné et se renouvelle automatiquement au même prix, sauf s'il est annulé avant la date de renouvellement. Annulez quand vous voulez dans le Play Store › Paiements et abonnements › Abonnements.",
			doneBody:
				"Google Play a confirmé. Les membres de l'équipe peuvent déjà utiliser PACE AI, Buddy Studio, Team Analytics et PACE Hydration.",
		},
		"de-DE": {
			confirming: "Bestätigung bei Google Play…",
			legal:
				"Die Zahlung wird bei Bestätigung des Kaufs deinem Google-Konto belastet. Das Abo schaltet Team Pro für bis zu 10 Mitglieder des Teams der abonnierenden Person frei und verlängert sich automatisch zum gleichen Preis, sofern es nicht vor dem Verlängerungsdatum gekündigt wird. Kündige jederzeit im Play Store › Zahlungen und Abos › Abos.",
			doneBody:
				"Google Play hat bestätigt. Die Teammitglieder können jetzt PACE AI, Buddy Studio, Team Analytics und PACE Hydration nutzen.",
		},
		"it-IT": {
			confirming: "Conferma con Google Play…",
			legal:
				"L'addebito avviene sul tuo account Google alla conferma dell'acquisto. L'abbonamento sblocca Team Pro per un massimo di 10 membri della squadra di chi si abbona e si rinnova automaticamente allo stesso prezzo, a meno che non venga disdetto prima della data di rinnovo. Disdici quando vuoi nel Play Store › Pagamenti e abbonamenti › Abbonamenti.",
			doneBody:
				"Google Play ha confermato. I membri della squadra possono già usare PACE AI, Buddy Studio, Team Analytics e PACE Hydration.",
		},
	},
};

export const PRO_TOASTS_ANDROID: IAndroidCopy<typeof PRO_TOASTS_PT> = {
	pt: {
		nothingToRestore: { message: "Confira se está usando a mesma conta Google da compra." },
		pending: {
			message: "A confirmação da Google Play pode levar alguns minutos. A equipe vira PRO sozinha.",
		},
	},
	translations: {
		"en-US": {
			nothingToRestore: {
				message: "Make sure you're using the same Google account you bought with.",
			},
			pending: {
				message:
					"Google Play's confirmation may take a few minutes. The team becomes PRO on its own.",
			},
		},
		"es-ES": {
			nothingToRestore: { message: "Comprueba que usas la misma cuenta de Google de la compra." },
			pending: {
				message:
					"La confirmación de Google Play puede tardar unos minutos. El equipo pasa a PRO solo.",
			},
		},
		"fr-FR": {
			nothingToRestore: {
				message: "Vérifiez que vous utilisez le même compte Google que pour l'achat.",
			},
			pending: {
				message:
					"La confirmation de Google Play peut prendre quelques minutes. L'équipe passe en PRO toute seule.",
			},
		},
		"de-DE": {
			nothingToRestore: { message: "Prüfe, ob du dasselbe Google-Konto wie beim Kauf nutzt." },
			pending: {
				message:
					"Die Bestätigung von Google Play kann ein paar Minuten dauern. Das Team wird von selbst PRO.",
			},
		},
		"it-IT": {
			nothingToRestore: { message: "Controlla di usare lo stesso account Google dell'acquisto." },
			pending: {
				message:
					"La conferma di Google Play può richiedere qualche minuto. La squadra diventa PRO da sola.",
			},
		},
	},
};
