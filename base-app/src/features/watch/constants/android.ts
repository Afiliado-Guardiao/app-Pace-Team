import type { IFloatingToastData } from "@/components/pace";
import type { ICopyTranslations } from "@/i18n";

// Android: as corridas do relógio chegam pelo Health Connect (Google), não
// pelo Apple Saúde. Só os textos que mudam; o resto vem do iPhone.
export const WATCH_ANDROID_PT = {
	title: "Relógio e Health Connect",
	heroBody:
		"Conecte o PACE TEAM ao Health Connect do celular. As corridas que o seu relógio salvar lá entram sozinhas no seu histórico e somam pontos para você e para a equipe.",
	connect: "Conectar ao Health Connect",
	privacy:
		"O PACE TEAM só lê as suas corridas (distância, tempo, batimentos e percurso). Não escreve nada no Health Connect e não usa esses dados para anúncio.",
	checkAccess:
		"Não chegou nenhuma corrida? Abra o Health Connect › Permissões de apps › PACE TEAM e confira se Exercícios e Distância estão liberados. No app do relógio, ligue o envio para o Health Connect.",
};

export const WATCH_ANDROID_TRANSLATIONS: ICopyTranslations<typeof WATCH_ANDROID_PT> = {
	"en-US": {
		title: "Watch & Health Connect",
		heroBody:
			"Connect PACE TEAM to Health Connect on your phone. Runs your watch saves there come into your history automatically and add points for you and your team.",
		connect: "Connect to Health Connect",
		privacy:
			"PACE TEAM only reads your runs (distance, time, heart rate and route). It doesn't write anything to Health Connect and doesn't use this data for ads.",
		checkAccess:
			"No runs came in? Open Health Connect › App permissions › PACE TEAM and check that Exercise and Distance are allowed. In your watch app, turn on syncing to Health Connect.",
	},
	"es-ES": {
		title: "Reloj y Health Connect",
		heroBody:
			"Conecta PACE TEAM a Health Connect en tu móvil. Las carreras que tu reloj guarde allí entran solas en tu historial y suman puntos para ti y tu equipo.",
		connect: "Conectar a Health Connect",
		privacy:
			"PACE TEAM solo lee tus carreras (distancia, tiempo, pulsaciones y recorrido). No escribe nada en Health Connect ni usa estos datos para anuncios.",
		checkAccess:
			"¿No llegó ninguna carrera? Abre Health Connect › Permisos de apps › PACE TEAM y revisa que Ejercicio y Distancia estén permitidos. En la app del reloj, activa el envío a Health Connect.",
	},
	"fr-FR": {
		title: "Montre et Health Connect",
		heroBody:
			"Connectez PACE TEAM à Health Connect sur votre téléphone. Les courses que votre montre y enregistre arrivent toutes seules dans votre historique et rapportent des points à vous et à votre équipe.",
		connect: "Se connecter à Health Connect",
		privacy:
			"PACE TEAM lit seulement vos courses (distance, temps, fréquence cardiaque et parcours). Il n'écrit rien dans Health Connect et n'utilise pas ces données pour la publicité.",
		checkAccess:
			"Aucune course reçue ? Ouvrez Health Connect › Autorisations des applis › PACE TEAM et vérifiez qu'Exercice et Distance sont autorisés. Dans l'appli de la montre, activez l'envoi vers Health Connect.",
	},
	"de-DE": {
		title: "Uhr und Health Connect",
		heroBody:
			"Verbinde PACE TEAM mit Health Connect auf deinem Handy. Läufe, die deine Uhr dort speichert, landen automatisch in deinem Verlauf und bringen Punkte für dich und dein Team.",
		connect: "Mit Health Connect verbinden",
		privacy:
			"PACE TEAM liest nur deine Läufe (Distanz, Zeit, Herzfrequenz und Strecke). Es schreibt nichts in Health Connect und nutzt diese Daten nicht für Werbung.",
		checkAccess:
			"Kein Lauf angekommen? Öffne Health Connect › App-Berechtigungen › PACE TEAM und prüfe, ob Training und Distanz erlaubt sind. Schalte in der App deiner Uhr die Übertragung zu Health Connect ein.",
	},
	"it-IT": {
		title: "Orologio e Health Connect",
		heroBody:
			"Collega PACE TEAM a Health Connect sul telefono. Le corse che il tuo orologio salva lì entrano da sole nel tuo storico e fanno punti per te e per la squadra.",
		connect: "Collega a Health Connect",
		privacy:
			"PACE TEAM legge solo le tue corse (distanza, tempo, battito e percorso). Non scrive nulla su Health Connect e non usa questi dati per la pubblicità.",
		checkAccess:
			"Non è arrivata nessuna corsa? Apri Health Connect › Autorizzazioni app › PACE TEAM e controlla che Esercizio e Distanza siano consentiti. Nell'app dell'orologio, attiva l'invio a Health Connect.",
	},
};

// Avisos que só o Android tem: Health Connect ausente e acesso negado
export const WATCH_ANDROID_TOASTS_PT = {
	missing: {
		tone: "info",
		icon: "download",
		title: "Instale o Health Connect",
		message: "Abrimos a Play Store. Depois de instalar, toque em Conectar de novo.",
	},
	denied: {
		tone: "danger",
		icon: "watch",
		title: "Corridas não liberadas",
		message: "Toque em Conectar e libere Exercícios no Health Connect.",
	},
} satisfies Record<string, IFloatingToastData>;

export const WATCH_ANDROID_TOASTS_TRANSLATIONS: ICopyTranslations<typeof WATCH_ANDROID_TOASTS_PT> =
	{
		"en-US": {
			missing: {
				title: "Install Health Connect",
				message: "We opened the Play Store. After installing, tap Connect again.",
			},
			denied: {
				title: "Runs not allowed",
				message: "Tap Connect and allow Exercise in Health Connect.",
			},
		},
		"es-ES": {
			missing: {
				title: "Instala Health Connect",
				message: "Abrimos la Play Store. Después de instalar, toca Conectar otra vez.",
			},
			denied: {
				title: "Carreras no permitidas",
				message: "Toca Conectar y permite Ejercicio en Health Connect.",
			},
		},
		"fr-FR": {
			missing: {
				title: "Installez Health Connect",
				message:
					"Nous avons ouvert le Play Store. Après l'installation, touchez Se connecter à nouveau.",
			},
			denied: {
				title: "Courses non autorisées",
				message: "Touchez Se connecter et autorisez Exercice dans Health Connect.",
			},
		},
		"de-DE": {
			missing: {
				title: "Health Connect installieren",
				message:
					"Wir haben den Play Store geöffnet. Tippe nach der Installation erneut auf Verbinden.",
			},
			denied: {
				title: "Läufe nicht erlaubt",
				message: "Tippe auf Verbinden und erlaube Training in Health Connect.",
			},
		},
		"it-IT": {
			missing: {
				title: "Installa Health Connect",
				message: "Abbiamo aperto il Play Store. Dopo l'installazione, tocca di nuovo Collega.",
			},
			denied: {
				title: "Corse non consentite",
				message: "Tocca Collega e consenti Esercizio in Health Connect.",
			},
		},
	};

// Onde ligar o envio ao Health Connect em cada relógio (sem prometer o
// caminho exato dos menus, que muda de versão para versão)
export const WATCH_ANDROID_BRANDS_PT: readonly { name: string; how: string }[] = [
	{
		name: "Samsung Galaxy Watch",
		how: "No Samsung Health, ligue o Health Connect nas configurações. Corra com o treino Corrida.",
	},
	{ name: "Garmin", how: "No app Garmin Connect, ligue o Health Connect nos apps conectados." },
	{
		name: "Pixel Watch, Fitbit e Wear OS",
		how: "No app Fitbit, ligue o Health Connect nas configurações.",
	},
	{
		name: "Xiaomi, Amazfit, Huawei, Polar",
		how: "No app do relógio, procure Health Connect e ligue.",
	},
];

export const WATCH_ANDROID_BRANDS_TRANSLATIONS: ICopyTranslations<typeof WATCH_ANDROID_BRANDS_PT> =
	{
		"en-US": [
			{
				how: "In Samsung Health, turn on Health Connect in settings. Run with the Running workout.",
			},
			{ how: "In the Garmin Connect app, turn on Health Connect under connected apps." },
			{
				name: "Pixel Watch, Fitbit and Wear OS",
				how: "In the Fitbit app, turn on Health Connect in settings.",
			},
			{ how: "In your watch app, look for Health Connect and turn it on." },
		],
		"es-ES": [
			{
				how: "En Samsung Health, activa Health Connect en ajustes. Corre con el entrenamiento Correr.",
			},
			{ how: "En la app Garmin Connect, activa Health Connect en apps conectadas." },
			{
				name: "Pixel Watch, Fitbit y Wear OS",
				how: "En la app Fitbit, activa Health Connect en ajustes.",
			},
			{ how: "En la app del reloj, busca Health Connect y actívalo." },
		],
		"fr-FR": [
			{
				how: "Dans Samsung Health, activez Health Connect dans les paramètres. Courez avec l'entraînement Course.",
			},
			{ how: "Dans l'appli Garmin Connect, activez Health Connect dans les applis connectées." },
			{
				name: "Pixel Watch, Fitbit et Wear OS",
				how: "Dans l'appli Fitbit, activez Health Connect dans les paramètres.",
			},
			{ how: "Dans l'appli de votre montre, cherchez Health Connect et activez-le." },
		],
		"de-DE": [
			{
				how: "Schalte in Samsung Health unter Einstellungen Health Connect ein. Lauf mit dem Training Laufen.",
			},
			{ how: "Schalte in der Garmin Connect App Health Connect unter verbundene Apps ein." },
			{
				name: "Pixel Watch, Fitbit und Wear OS",
				how: "Schalte in der Fitbit App Health Connect in den Einstellungen ein.",
			},
			{ how: "Suche in der App deiner Uhr nach Health Connect und schalte es ein." },
		],
		"it-IT": [
			{
				how: "In Samsung Health, attiva Health Connect nelle impostazioni. Corri con l'allenamento Corsa.",
			},
			{ how: "Nell'app Garmin Connect, attiva Health Connect nelle app collegate." },
			{
				name: "Pixel Watch, Fitbit e Wear OS",
				how: "Nell'app Fitbit, attiva Health Connect nelle impostazioni.",
			},
			{ how: "Nell'app dell'orologio, cerca Health Connect e attivalo." },
		],
	};
