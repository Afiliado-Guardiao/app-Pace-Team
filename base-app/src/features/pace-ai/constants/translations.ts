import type { ICopyTranslations } from "@/i18n";

import type {
	AI_CONSENT_PT,
	AI_ERRORS_PT,
	PACE_AI_PT,
	SUGGESTIONS_PT,
	VOICE_ERRORS_PT,
	VOICE_SPEEDS_PT,
} from "./index";

export const PACE_AI_TRANSLATIONS: ICopyTranslations<typeof PACE_AI_PT> = {
	"en-US": {
		history: "Chats",
		greeting: (name) =>
			name
				? `Hi, ${name}! Ask me anything about your runs.`
				: "Hi! Ask me anything about your runs.",
		weekTitle: "Your week",
		weekRuns: "runs",
		weekPace: "avg pace",
		prevWeek: (km) => `Last week: ${km} km`,
		noRuns: "No runs this week yet. Ready to head out for the first one?",
		weeksLabel: "Last 8 weeks",
		suggestionsTitle: "Quick questions",
		placeholder: "Ask Buddy…",
		listening: "I'm listening… go ahead",
		thinking: "Buddy is thinking",
		send: "Send question",
		mic: "Talk to Buddy",
		micStop: "Stop listening",
		speakOn: "Read answers aloud",
		speakOff: "Stop reading answers",
		speed: "Voice speed",
		listenAgain: "Listen",
		listenStop: "Stop",
		listenAgainLabel: "Listen to this answer again",
		voiceTip:
			"For a much more natural Buddy voice, download a better voice on your iPhone: Settings › Accessibility › Spoken Content › Voices › English › choose an Enhanced voice.",
		left: (n, limit) => `${String(n)} of ${String(limit)} questions left today`,
		disclaimer:
			"PACE AI only uses runs logged in PACE TEAM. It doesn't replace a doctor or a coach.",
		newChat: "New chat",
		emptyHistory: "Your chats with Buddy show up here.",
		remove: "Delete chat",
		close: "Close",
		previewNumbers: (km, runs) => `This week you've already run ${km} km in ${runs} runs.`,
		previewReply: (numbers) =>
			`This is a preview. In the app, I answer with your real runs. ${numbers}`,
	},
	"es-ES": {
		history: "Conversaciones",
		greeting: (name) =>
			name
				? `¡Hola, ${name}! Pregúntame lo que quieras sobre tus carreras.`
				: "¡Hola! Pregúntame lo que quieras sobre tus carreras.",
		weekTitle: "Tu semana",
		weekRuns: "carreras",
		weekPace: "ritmo medio",
		prevWeek: (km) => `Semana pasada: ${km} km`,
		noRuns: "Aún no hay carreras esta semana. ¿Salimos a por la primera?",
		weeksLabel: "Últimas 8 semanas",
		suggestionsTitle: "Preguntas rápidas",
		placeholder: "Pregúntale a Buddy…",
		listening: "Te escucho… habla",
		thinking: "Buddy está pensando",
		send: "Enviar pregunta",
		mic: "Hablar con Buddy",
		micStop: "Dejar de escuchar",
		speakOn: "Leer las respuestas en voz alta",
		speakOff: "Dejar de leer las respuestas",
		speed: "Velocidad de la voz",
		listenAgain: "Escuchar",
		listenStop: "Parar",
		listenAgainLabel: "Escuchar esta respuesta otra vez",
		voiceTip:
			"Para que la voz de Buddy sea mucho más natural, descarga una voz mejor en el iPhone: Ajustes › Accesibilidad › Contenido leído › Voces › Español › elige una voz Mejorada.",
		left: (n, limit) => `Te quedan ${String(n)} de ${String(limit)} preguntas hoy`,
		disclaimer:
			"PACE AI solo usa las carreras registradas en PACE TEAM. No sustituye a un médico ni a un entrenador.",
		newChat: "Nueva conversación",
		emptyHistory: "Tus conversaciones con Buddy aparecen aquí.",
		remove: "Borrar conversación",
		close: "Cerrar",
		previewNumbers: (km, runs) => `Esta semana ya corriste ${km} km en ${runs} carreras.`,
		previewReply: (numbers) =>
			`Esto es una vista previa. En la app, respondo con tus carreras reales. ${numbers}`,
	},
	"fr-FR": {
		history: "Conversations",
		greeting: (name) =>
			name
				? `Salut, ${name} ! Posez-moi toutes vos questions sur vos courses.`
				: "Salut ! Posez-moi toutes vos questions sur vos courses.",
		weekTitle: "Votre semaine",
		weekRuns: "courses",
		weekPace: "allure moy.",
		prevWeek: (km) => `Semaine dernière : ${km} km`,
		noRuns: "Aucune course cette semaine pour l'instant. On sort pour la première ?",
		weeksLabel: "8 dernières semaines",
		suggestionsTitle: "Questions rapides",
		placeholder: "Demandez à Buddy…",
		listening: "Je vous écoute… parlez",
		thinking: "Buddy réfléchit",
		send: "Envoyer la question",
		mic: "Parler à Buddy",
		micStop: "Arrêter l'écoute",
		speakOn: "Lire les réponses à voix haute",
		speakOff: "Arrêter la lecture des réponses",
		speed: "Vitesse de la voix",
		listenAgain: "Écouter",
		listenStop: "Arrêter",
		listenAgainLabel: "Réécouter cette réponse",
		voiceTip:
			"Pour une voix de Buddy bien plus naturelle, téléchargez une meilleure voix sur l'iPhone : Réglages › Accessibilité › Contenu énoncé › Voix › Français › choisissez une voix Améliorée.",
		left: (n, limit) => `Il vous reste ${String(n)} questions sur ${String(limit)} aujourd'hui`,
		disclaimer:
			"PACE AI utilise uniquement les courses enregistrées dans PACE TEAM. Elle ne remplace ni un médecin ni un coach.",
		newChat: "Nouvelle conversation",
		emptyHistory: "Vos conversations avec Buddy apparaissent ici.",
		remove: "Supprimer la conversation",
		close: "Fermer",
		previewNumbers: (km, runs) =>
			`Cette semaine, vous avez déjà couru ${km} km en ${runs} courses.`,
		previewReply: (numbers) =>
			`Ceci est un aperçu. Dans l'app, je réponds avec vos vraies courses. ${numbers}`,
	},
	"de-DE": {
		history: "Unterhaltungen",
		greeting: (name) =>
			name
				? `Hi, ${name}! Frag mich alles zu deinen Läufen.`
				: "Hi! Frag mich alles zu deinen Läufen.",
		weekTitle: "Deine Woche",
		weekRuns: "Läufe",
		weekPace: "Ø Pace",
		prevWeek: (km) => `Letzte Woche: ${km} km`,
		noRuns: "Diese Woche noch kein Lauf. Raus zum ersten?",
		weeksLabel: "Letzte 8 Wochen",
		suggestionsTitle: "Schnelle Fragen",
		placeholder: "Frag Buddy…",
		listening: "Ich höre zu… sprich ruhig",
		thinking: "Buddy denkt nach",
		send: "Frage senden",
		mic: "Mit Buddy sprechen",
		micStop: "Zuhören beenden",
		speakOn: "Antworten vorlesen",
		speakOff: "Vorlesen beenden",
		speed: "Sprechtempo",
		listenAgain: "Anhören",
		listenStop: "Stopp",
		listenAgainLabel: "Diese Antwort nochmal anhören",
		voiceTip:
			"Für eine viel natürlichere Buddy-Stimme lade eine bessere Stimme aufs iPhone: Einstellungen › Bedienungshilfen › Gesprochene Inhalte › Stimmen › Deutsch › wähle eine erweiterte Stimme.",
		left: (n, limit) => `Noch ${String(n)} von ${String(limit)} Fragen heute`,
		disclaimer:
			"PACE AI nutzt nur die in PACE TEAM erfassten Läufe. Sie ersetzt weder Arzt noch Trainer.",
		newChat: "Neue Unterhaltung",
		emptyHistory: "Deine Unterhaltungen mit Buddy erscheinen hier.",
		remove: "Unterhaltung löschen",
		close: "Schließen",
		previewNumbers: (km, runs) => `Diese Woche bist du schon ${km} km in ${runs} Läufen gelaufen.`,
		previewReply: (numbers) =>
			`Das ist eine Vorschau. In der App antworte ich mit deinen echten Läufen. ${numbers}`,
	},
	"it-IT": {
		history: "Conversazioni",
		greeting: (name) =>
			name
				? `Ciao, ${name}! Chiedimi quello che vuoi sulle tue corse.`
				: "Ciao! Chiedimi quello che vuoi sulle tue corse.",
		weekTitle: "La tua settimana",
		weekRuns: "corse",
		weekPace: "passo medio",
		prevWeek: (km) => `Settimana scorsa: ${km} km`,
		noRuns: "Ancora nessuna corsa questa settimana. Usciamo per la prima?",
		weeksLabel: "Ultime 8 settimane",
		suggestionsTitle: "Domande rapide",
		placeholder: "Chiedi a Buddy…",
		listening: "Ti ascolto… parla pure",
		thinking: "Buddy sta pensando",
		send: "Invia domanda",
		mic: "Parla con Buddy",
		micStop: "Smetti di ascoltare",
		speakOn: "Leggi le risposte ad alta voce",
		speakOff: "Smetti di leggere le risposte",
		speed: "Velocità della voce",
		listenAgain: "Ascolta",
		listenStop: "Stop",
		listenAgainLabel: "Riascolta questa risposta",
		voiceTip:
			"Per una voce di Buddy molto più naturale, scarica una voce migliore sull'iPhone: Impostazioni › Accessibilità › Contenuto letto ad alta voce › Voci › Italiano › scegli una voce Migliorata.",
		left: (n, limit) => `Ti restano ${String(n)} domande su ${String(limit)} oggi`,
		disclaimer:
			"PACE AI usa solo le corse registrate in PACE TEAM. Non sostituisce medico né allenatore.",
		newChat: "Nuova conversazione",
		emptyHistory: "Le tue conversazioni con Buddy appaiono qui.",
		remove: "Elimina conversazione",
		close: "Chiudi",
		previewNumbers: (km, runs) => `Questa settimana hai già corso ${km} km in ${runs} corse.`,
		previewReply: (numbers) =>
			`Questa è un'anteprima. Nell'app rispondo con le tue corse vere. ${numbers}`,
	},
};

export const SUGGESTIONS_TRANSLATIONS: ICopyTranslations<typeof SUGGESTIONS_PT> = {
	"en-US": [
		"How was my running week?",
		"Am I improving?",
		"How can I improve my pace?",
		"What was my best run?",
		"How much did I run this month?",
		"What should I focus on next week?",
		"Who on the team ran the least this week?",
		"How can I help my team climb the ranking?",
	],
	"es-ES": [
		"¿Cómo fue mi semana de carreras?",
		"¿Estoy mejorando?",
		"¿Cómo puedo mejorar mi ritmo?",
		"¿Cuál fue mi mejor carrera?",
		"¿Cuánto corrí este mes?",
		"¿En qué debo enfocarme la próxima semana?",
		"¿Quién del equipo corrió menos esta semana?",
		"¿Cómo puedo ayudar a mi equipo a subir en la clasificación?",
	],
	"fr-FR": [
		"Comment s'est passée ma semaine de course ?",
		"Est-ce que je progresse ?",
		"Comment améliorer mon allure ?",
		"Quelle a été ma meilleure course ?",
		"Combien ai-je couru ce mois-ci ?",
		"Sur quoi me concentrer la semaine prochaine ?",
		"Qui dans l'équipe a le moins couru cette semaine ?",
		"Comment aider mon équipe à monter au classement ?",
	],
	"de-DE": [
		"Wie war meine Laufwoche?",
		"Werde ich besser?",
		"Wie kann ich meine Pace verbessern?",
		"Was war mein bester Lauf?",
		"Wie viel bin ich diesen Monat gelaufen?",
		"Worauf sollte ich mich nächste Woche konzentrieren?",
		"Wer im Team ist diese Woche am wenigsten gelaufen?",
		"Wie kann ich meinem Team helfen, in der Rangliste aufzusteigen?",
	],
	"it-IT": [
		"Com'è andata la mia settimana di corsa?",
		"Sto migliorando?",
		"Come posso migliorare il mio passo?",
		"Qual è stata la mia corsa migliore?",
		"Quanto ho corso questo mese?",
		"Su cosa dovrei concentrarmi la prossima settimana?",
		"Chi della squadra ha corso meno questa settimana?",
		"Come posso aiutare la mia squadra a salire in classifica?",
	],
};

export const AI_ERRORS_TRANSLATIONS: ICopyTranslations<typeof AI_ERRORS_PT> = {
	"en-US": {
		limit: {
			title: "Daily limit",
			message: "You've used today's questions. Buddy's back in full force tomorrow!",
		},
		not_pro: { message: "PACE AI is part of Team Pro. Talk to your team captain." },
		not_configured: { message: "PACE AI is being switched on. Try again in a bit." },
		busy: { message: "Buddy is busy right now. Try again in a few seconds." },
		offline: { title: "No internet", message: "Check your connection and try again." },
	},
	"es-ES": {
		limit: {
			title: "Límite del día",
			message: "Ya hiciste las preguntas de hoy. ¡Mañana Buddy vuelve con todo!",
		},
		not_pro: { message: "PACE AI es parte de Team Pro. Habla con el capitán de tu equipo." },
		not_configured: { message: "PACE AI se está activando. Inténtalo de nuevo en un rato." },
		busy: { message: "Buddy está ocupado ahora. Inténtalo de nuevo en unos segundos." },
		offline: { title: "Sin internet", message: "Revisa tu conexión e inténtalo de nuevo." },
	},
	"fr-FR": {
		limit: {
			title: "Limite du jour",
			message: "Vous avez posé toutes vos questions du jour. Buddy revient en forme demain !",
		},
		not_pro: { message: "PACE AI fait partie de Team Pro. Parlez au capitaine de votre équipe." },
		not_configured: { message: "PACE AI est en cours d'activation. Réessayez dans un instant." },
		busy: { message: "Buddy est occupé pour le moment. Réessayez dans quelques secondes." },
		offline: { title: "Pas d'internet", message: "Vérifiez votre connexion et réessayez." },
	},
	"de-DE": {
		limit: {
			title: "Tageslimit",
			message: "Du hast deine Fragen für heute gestellt. Morgen ist Buddy wieder voll da!",
		},
		not_pro: { message: "PACE AI gehört zu Team Pro. Sprich mit dem Kapitän deines Teams." },
		not_configured: { message: "PACE AI wird gerade eingeschaltet. Versuch es gleich nochmal." },
		busy: { message: "Buddy ist gerade beschäftigt. Versuch es in ein paar Sekunden nochmal." },
		offline: { title: "Kein Internet", message: "Prüf deine Verbindung und versuch es nochmal." },
	},
	"it-IT": {
		limit: {
			title: "Limite giornaliero",
			message: "Hai già fatto le domande di oggi. Domani Buddy torna alla carica!",
		},
		not_pro: { message: "PACE AI fa parte di Team Pro. Parla con il capitano della tua squadra." },
		not_configured: { message: "PACE AI si sta attivando. Riprova tra poco." },
		busy: { message: "Buddy è occupato ora. Riprova tra qualche secondo." },
		offline: { title: "Nessuna connessione", message: "Controlla la connessione e riprova." },
	},
};

// Só o inglês usa ponto decimal ("1.5x"); as outras línguas ficam com "1,5x"
export const VOICE_SPEEDS_TRANSLATIONS: ICopyTranslations<typeof VOICE_SPEEDS_PT> = {
	"en-US": [{ label: "1x" }, { label: "1.5x" }, { label: "2x" }],
};

export const VOICE_ERRORS_TRANSLATIONS: ICopyTranslations<typeof VOICE_ERRORS_PT> = {
	"en-US": {
		denied: {
			title: "Microphone",
			message: "Allow the microphone and speech recognition in iPhone Settings.",
		},
		unavailable: { title: "Voice", message: "Voice chat isn't available on this device." },
	},
	"es-ES": {
		denied: {
			title: "Micrófono",
			message: "Activa el micrófono y el reconocimiento de voz en los Ajustes del iPhone.",
		},
		unavailable: {
			title: "Voz",
			message: "La conversación por voz no está disponible en este dispositivo.",
		},
	},
	"fr-FR": {
		denied: {
			title: "Micro",
			message: "Autorisez le micro et la reconnaissance vocale dans les Réglages de l'iPhone.",
		},
		unavailable: {
			title: "Voix",
			message: "La conversation vocale n'est pas disponible sur cet appareil.",
		},
	},
	"de-DE": {
		denied: {
			title: "Mikrofon",
			message: "Erlaube Mikrofon und Spracherkennung in den iPhone-Einstellungen.",
		},
		unavailable: { title: "Sprache", message: "Sprachchat ist auf diesem Gerät nicht verfügbar." },
	},
	"it-IT": {
		denied: {
			title: "Microfono",
			message: "Consenti microfono e riconoscimento vocale nelle Impostazioni dell'iPhone.",
		},
		unavailable: {
			title: "Voce",
			message: "La conversazione vocale non è disponibile su questo dispositivo.",
		},
	},
};

export const AI_CONSENT_TRANSLATIONS: ICopyTranslations<typeof AI_CONSENT_PT> = {
	"en-US": {
		title: "Before you chat with Buddy",
		lead: "To answer, PACE AI sends to Anthropic, the company that makes the Claude AI:",
		items: [
			"your question and the messages in this chat;",
			"a summary of your runs in PACE TEAM, including those from your watch via the Health app (distance, time, pace and dates), and your first name;",
			"the name and km of your team and teammates, which you already see within the team.",
		],
		use: "This data is used only to generate the answer: Anthropic doesn't use it to train the AI or for advertising. GPS route, heart rate and email are not sent. Chats are saved in your account and you can delete them whenever you want.",
		privacy: "View the Privacy Policy",
		accept: "I agree, let's chat",
		decline: "Not now",
	},
	"es-ES": {
		title: "Antes de hablar con Buddy",
		lead: "Para responder, PACE AI envía a Anthropic, la empresa que crea la IA Claude:",
		items: [
			"tu pregunta y los mensajes de esta conversación;",
			"el resumen de tus carreras en PACE TEAM, incluidas las que llegaron del reloj a través de la app Salud (distancia, tiempo, ritmo y fechas), y tu nombre de pila;",
			"el nombre y los km de tu equipo y de tus compañeros, que ya veis dentro del equipo.",
		],
		use: "Estos datos solo sirven para generar la respuesta: Anthropic no los usa para entrenar la IA ni para publicidad. El recorrido GPS, la frecuencia cardiaca y el correo no se envían. Las conversaciones se guardan en tu cuenta y puedes borrarlas cuando quieras.",
		privacy: "Ver la Política de Privacidad",
		accept: "Acepto, hablemos",
		decline: "Ahora no",
	},
	"fr-FR": {
		title: "Avant de discuter avec Buddy",
		lead: "Pour répondre, PACE AI envoie à Anthropic, l'entreprise qui développe l'IA Claude :",
		items: [
			"votre question et les messages de cette conversation ;",
			"le résumé de vos courses dans PACE TEAM, y compris celles venues de la montre via l'app Santé (distance, temps, allure et dates), et votre prénom ;",
			"le nom et les km de votre équipe et de vos coéquipiers, que vous voyez déjà dans l'équipe.",
		],
		use: "Ces données servent uniquement à générer la réponse : Anthropic ne les utilise ni pour entraîner l'IA ni pour la publicité. Le parcours GPS, la fréquence cardiaque et l'e-mail ne sont pas envoyés. Les conversations sont enregistrées dans votre compte et vous pouvez les supprimer quand vous voulez.",
		privacy: "Voir la politique de confidentialité",
		accept: "J'accepte, discutons",
		decline: "Pas maintenant",
	},
	"de-DE": {
		title: "Bevor du mit Buddy chattest",
		lead: "Um zu antworten, sendet PACE AI an Anthropic, das Unternehmen hinter der KI Claude:",
		items: [
			"deine Frage und die Nachrichten dieser Unterhaltung;",
			"eine Zusammenfassung deiner Läufe in PACE TEAM, auch der von der Uhr über die Health-App (Distanz, Zeit, Pace und Datum), und deinen Vornamen;",
			"den Namen und die km deines Teams und deiner Teamkollegen, die ihr im Team schon seht.",
		],
		use: "Diese Daten dienen nur dazu, die Antwort zu erstellen: Anthropic nutzt sie weder zum Trainieren der KI noch für Werbung. GPS-Strecke, Herzfrequenz und E-Mail werden nicht gesendet. Die Unterhaltungen werden in deinem Konto gespeichert und du kannst sie jederzeit löschen.",
		privacy: "Datenschutzerklärung ansehen",
		accept: "Einverstanden, los geht's",
		decline: "Jetzt nicht",
	},
	"it-IT": {
		title: "Prima di parlare con Buddy",
		lead: "Per rispondere, PACE AI invia ad Anthropic, l'azienda che sviluppa l'IA Claude:",
		items: [
			"la tua domanda e i messaggi di questa conversazione;",
			"il riepilogo delle tue corse in PACE TEAM, comprese quelle arrivate dall'orologio tramite l'app Salute (distanza, tempo, passo e date), e il tuo nome;",
			"il nome e i km della tua squadra e dei compagni, che vedete già nella squadra.",
		],
		use: "Questi dati servono solo a generare la risposta: Anthropic non li usa per addestrare l'IA né per pubblicità. Percorso GPS, battito cardiaco ed e-mail non vengono inviati. Le conversazioni restano salvate nel tuo account e puoi eliminarle quando vuoi.",
		privacy: "Leggi l'Informativa sulla privacy",
		accept: "Accetto, parliamo",
		decline: "Non ora",
	},
};
