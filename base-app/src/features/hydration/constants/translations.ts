import type { ICopyTranslations } from "@/i18n";

import type { DAY_LETTERS_PT, HYDRO_PT } from "./index";
import type { SETUP_PT, SETUP_STEPS_PT } from "./setup";

export const HYDRO_TRANSLATIONS: ICopyTranslations<typeof HYDRO_PT> = {
	"en-US": {
		todayLabel: "Today",
		of: (target) => `of about ${target}`,
		remaining: (ml) => `${ml} to go for today's estimate`,
		reached: "You've hit today's estimate. Now just drink when you're thirsty.",
		restricted: "You marked a medical guidance: the app shows no goal, only what you log.",
		estimateFrom: (base, runs) =>
			runs ? `Daily base ${base} + run replacement ${runs}` : `Daily base ${base} (no run today)`,
		noWeight: "Enter your weight so the estimate fits you.",
		addTitle: "Log water",
		other: "Other",
		logTitle: "Today's logs",
		logTotal: "Today's total",
		logEmpty: "No logs today yet. Tap a glass above.",
		remove: "Delete log",
		weekTitle: "Last 7 days",
		runTitle: "Hydration and running",
		before: "Before",
		during: "During",
		after: "After",
		beforeText: (min, max) =>
			`About ${min} to ${max}, 2 to 4 hours before running. If your urine is pale, you're on track.`,
		duringNone: "Runs of up to 45 min usually don't need water midway. Drink if you're thirsty.",
		duringSips: "Bring water and sip when thirsty, especially in the heat.",
		duringPlan:
			"Long run: plan water along the route and drink to thirst, without going over what you lose in sweat.",
		afterNone: "After your next run, PACE shows here how much to replace.",
		afterText: (ml, loss) =>
			`Replace about ${ml} little by little over the next 2 to 4 hours (you lost around ${loss} of sweat).`,
		afterLog: "Log replacement",
		rateBy: (rate, personal) =>
			personal
				? `From your weigh-in: ${rate}/h of sweat`
				: `Estimated from your pace and the weather: ${rate}/h of sweat`,
		sweatTitle: "Your sweat rate",
		sweatText:
			"Weigh yourself before and after a run (without wet clothes) and note how much you drank. PACE works out how much you sweat per hour.",
		sweatNone: "No weigh-ins yet.",
		sweatAdd: "Do a weigh-in",
		sweatItem: (rate, minutes) => `${rate}/h · ${minutes} min run`,
		sweatInvalid: "The numbers don't add up. Check the weights and the duration.",
		remindersTitle: "Reminders",
		remindersOn: "Buddy reminders",
		every: "Every",
		window: (start, end) => `From ${start} to ${end}`,
		startAt: "Starts at",
		endAt: "Ends at",
		postRun: "Replacement alert after the run",
		quiet: "Never before 7h or after 22h.",
		profileTitle: "Your details",
		weight: "Weight",
		height: "Height",
		age: "Age",
		notInformed: "not set",
		editData: "Edit details",
		restriction: "I have medical guidance on fluids",
		restrictionNote: "Guidance (optional)",
		restrictionHelp:
			"With medical guidance (kidneys, heart, others), always follow what your doctor told you.",
		save: "Save",
		cancel: "Cancel",
		amountTitle: "How much did you drink?",
		amountLabel: "Milliliters",
		bodyTitle: "Your details",
		weightLabel: "Weight (kg)",
		heightLabel: "Height (cm)",
		preKg: "Weight before (kg)",
		postKg: "Weight after (kg)",
		minutes: "Duration (min)",
		fluidMl: "Drank during (ml)",
		disclaimer:
			"PACE HYDRATION offers hydration tracking and estimates, not diagnosis or treatment. Don't force yourself to drink beyond thirst. If in doubt, see a health professional.",
		saved: "Logged",
		kinds: { pre: " · before the run", during: " · during the run", post: " · replacement" },
		ageValue: (age) => `${age} years`,
		hourEarlier: (label) => `${label}: one hour earlier`,
		hourLater: (label) => `${label}: one hour later`,
	},
	"es-ES": {
		todayLabel: "Hoy",
		of: (target) => `de unos ${target}`,
		remaining: (ml) => `Faltan ${ml} para la estimación de hoy`,
		reached: "Llegaste a la estimación de hoy. Ahora bebe según la sed.",
		restricted: "Marcaste una indicación médica: la app no muestra meta, solo lo que registres.",
		estimateFrom: (base, runs) =>
			runs
				? `Base del día ${base} + reposición de las carreras ${runs}`
				: `Base del día ${base} (sin carrera hoy)`,
		noWeight: "Indica tu peso para que la estimación se ajuste a ti.",
		addTitle: "Registrar agua",
		other: "Otro",
		logTitle: "Registros de hoy",
		logTotal: "Total de hoy",
		logEmpty: "Aún no hay registros hoy. Toca un vaso de arriba.",
		remove: "Borrar registro",
		weekTitle: "Últimos 7 días",
		runTitle: "Hidratación y carrera",
		before: "Antes",
		during: "Durante",
		after: "Después",
		beforeText: (min, max) =>
			`Unos ${min} a ${max}, entre 2 y 4 horas antes de correr. Si la orina está bien clara, vas bien.`,
		duringNone:
			"Las carreras de hasta 45 min normalmente no piden agua a mitad. Bebe si tienes sed.",
		duringSips: "Lleva agua y bebe sorbos según la sed, sobre todo con calor.",
		duringPlan:
			"Carrera larga: planifica agua en el recorrido y bebe según la sed, sin pasarte de lo que pierdes en sudor.",
		afterNone: "Después de la próxima carrera, PACE te muestra aquí cuánto reponer.",
		afterText: (ml, loss) =>
			`Repón unos ${ml} poco a poco en las próximas 2 a 4 horas (perdiste alrededor de ${loss} de sudor).`,
		afterLog: "Registrar reposición",
		rateBy: (rate, personal) =>
			personal
				? `Según tu pesaje: ${rate}/h de sudor`
				: `Estimado por tu ritmo y el clima: ${rate}/h de sudor`,
		sweatTitle: "Tu tasa de sudor",
		sweatText:
			"Pésate antes y después de una carrera (sin ropa mojada) y anota cuánto bebiste. PACE calcula cuánto sudas por hora.",
		sweatNone: "Aún no hay pesajes.",
		sweatAdd: "Hacer el pesaje",
		sweatItem: (rate, minutes) => `${rate}/h · carrera de ${minutes} min`,
		sweatInvalid: "Los números no cuadran. Revisa los pesos y la duración.",
		remindersTitle: "Recordatorios",
		remindersOn: "Recordatorios de Buddy",
		every: "Cada",
		window: (start, end) => `De ${start} a ${end}`,
		startAt: "Empieza a las",
		endAt: "Termina a las",
		postRun: "Aviso de reposición después de la carrera",
		quiet: "Nunca antes de las 7h ni después de las 22h.",
		profileTitle: "Tus datos",
		weight: "Peso",
		height: "Altura",
		age: "Edad",
		notInformed: "sin indicar",
		editData: "Editar datos",
		restriction: "Tengo indicación médica sobre líquidos",
		restrictionNote: "Indicación (opcional)",
		restrictionHelp:
			"Con indicación médica (riñones, corazón, otras), sigue siempre lo que te indicó tu médico.",
		save: "Guardar",
		cancel: "Cancelar",
		amountTitle: "¿Cuánto bebiste?",
		amountLabel: "Mililitros",
		bodyTitle: "Tus datos",
		weightLabel: "Peso (kg)",
		heightLabel: "Altura (cm)",
		preKg: "Peso antes (kg)",
		postKg: "Peso después (kg)",
		minutes: "Duración (min)",
		fluidMl: "Bebiste durante (ml)",
		disclaimer:
			"PACE HYDRATION ofrece seguimiento y estimaciones de hidratación, no diagnóstico ni tratamiento. No te fuerces a beber más allá de la sed. Ante la duda, consulta a un profesional de la salud.",
		saved: "Registrado",
		kinds: {
			pre: " · antes de la carrera",
			during: " · durante la carrera",
			post: " · reposición",
		},
		ageValue: (age) => `${age} años`,
		hourEarlier: (label) => `${label}: una hora antes`,
		hourLater: (label) => `${label}: una hora después`,
	},
	"fr-FR": {
		todayLabel: "Aujourd'hui",
		of: (target) => `sur environ ${target}`,
		remaining: (ml) => `Encore ${ml} pour l'estimation du jour`,
		reached: "Vous avez atteint l'estimation du jour. Maintenant, buvez selon votre soif.",
		restricted:
			"Vous avez indiqué un avis médical : l'app n'affiche pas d'objectif, seulement ce que vous enregistrez.",
		estimateFrom: (base, runs) =>
			runs
				? `Base du jour ${base} + compensation des courses ${runs}`
				: `Base du jour ${base} (pas de course aujourd'hui)`,
		noWeight: "Indiquez votre poids pour une estimation à votre mesure.",
		addTitle: "Enregistrer de l'eau",
		other: "Autre",
		logTitle: "Enregistrements du jour",
		logTotal: "Total du jour",
		logEmpty: "Aucun enregistrement aujourd'hui. Touchez un verre ci-dessus.",
		remove: "Supprimer l'enregistrement",
		weekTitle: "7 derniers jours",
		runTitle: "Hydratation et course",
		before: "Avant",
		during: "Pendant",
		after: "Après",
		beforeText: (min, max) =>
			`Environ ${min} à ${max}, 2 à 4 heures avant de courir. Si vos urines sont bien claires, tout va bien.`,
		duringNone:
			"Les courses jusqu'à 45 min ne demandent généralement pas d'eau en route. Buvez si vous avez soif.",
		duringSips:
			"Prenez de l'eau et buvez par petites gorgées selon la soif, surtout quand il fait chaud.",
		duringPlan:
			"Course longue : prévoyez de l'eau sur le parcours et buvez selon la soif, sans dépasser ce que vous perdez en sueur.",
		afterNone: "Après votre prochaine course, PACE affiche ici combien compenser.",
		afterText: (ml, loss) =>
			`Compensez environ ${ml} petit à petit dans les 2 à 4 heures suivantes (vous avez perdu environ ${loss} de sueur).`,
		afterLog: "Enregistrer la compensation",
		rateBy: (rate, personal) =>
			personal
				? `D'après votre pesée : ${rate}/h de sueur`
				: `Estimé selon votre allure et la météo : ${rate}/h de sueur`,
		sweatTitle: "Votre taux de sudation",
		sweatText:
			"Pesez-vous avant et après une course (sans vêtements mouillés) et notez combien vous avez bu. PACE calcule combien vous transpirez par heure.",
		sweatNone: "Aucune pesée pour l'instant.",
		sweatAdd: "Faire la pesée",
		sweatItem: (rate, minutes) => `${rate}/h · course de ${minutes} min`,
		sweatInvalid: "Les chiffres ne collent pas. Vérifiez les poids et la durée.",
		remindersTitle: "Rappels",
		remindersOn: "Rappels de Buddy",
		every: "Toutes les",
		window: (start, end) => `De ${start} à ${end}`,
		startAt: "Commence à",
		endAt: "Termine à",
		postRun: "Alerte de compensation après la course",
		quiet: "Jamais avant 7h ni après 22h.",
		profileTitle: "Vos données",
		weight: "Poids",
		height: "Taille",
		age: "Âge",
		notInformed: "non renseigné",
		editData: "Modifier les données",
		restriction: "J'ai un avis médical sur les liquides",
		restrictionNote: "Avis (facultatif)",
		restrictionHelp:
			"Avec un avis médical (reins, cœur, autres), suivez toujours ce que votre médecin vous a indiqué.",
		save: "Enregistrer",
		cancel: "Annuler",
		amountTitle: "Combien avez-vous bu ?",
		amountLabel: "Millilitres",
		bodyTitle: "Vos données",
		weightLabel: "Poids (kg)",
		heightLabel: "Taille (cm)",
		preKg: "Poids avant (kg)",
		postKg: "Poids après (kg)",
		minutes: "Durée (min)",
		fluidMl: "Bu pendant (ml)",
		disclaimer:
			"PACE HYDRATION propose un suivi et des estimations d'hydratation, pas un diagnostic ni un traitement. Ne vous forcez pas à boire au-delà de la soif. En cas de doute, consultez un professionnel de santé.",
		saved: "Enregistré",
		kinds: { pre: " · avant la course", during: " · pendant la course", post: " · compensation" },
		ageValue: (age) => `${age} ans`,
		hourEarlier: (label) => `${label} : une heure plus tôt`,
		hourLater: (label) => `${label} : une heure plus tard`,
	},
	"de-DE": {
		todayLabel: "Heute",
		of: (target) => `von etwa ${target}`,
		remaining: (ml) => `Noch ${ml} bis zur heutigen Schätzung`,
		reached: "Du hast die heutige Schätzung erreicht. Jetzt einfach nach Durst trinken.",
		restricted:
			"Du hast eine ärztliche Vorgabe angegeben: Die App zeigt kein Ziel, nur was du einträgst.",
		estimateFrom: (base, runs) =>
			runs
				? `Tagesbasis ${base} + Ausgleich für Läufe ${runs}`
				: `Tagesbasis ${base} (heute kein Lauf)`,
		noWeight: "Gib dein Gewicht an, damit die Schätzung zu dir passt.",
		addTitle: "Wasser eintragen",
		other: "Andere",
		logTitle: "Heutige Einträge",
		logTotal: "Heute gesamt",
		logEmpty: "Heute noch keine Einträge. Tippe oben auf ein Glas.",
		remove: "Eintrag löschen",
		weekTitle: "Letzte 7 Tage",
		runTitle: "Trinken und Laufen",
		before: "Vorher",
		during: "Währenddessen",
		after: "Danach",
		beforeText: (min, max) =>
			`Etwa ${min} bis ${max}, 2 bis 4 Stunden vor dem Lauf. Ist dein Urin schön hell, passt alles.`,
		duringNone:
			"Läufe bis 45 Min. brauchen meist kein Wasser unterwegs. Trink, wenn du Durst hast.",
		duringSips: "Nimm Wasser mit und trink schluckweise nach Durst, vor allem bei Hitze.",
		duringPlan:
			"Langer Lauf: Plane Wasser auf der Strecke ein und trink nach Durst, aber nicht mehr, als du schwitzt.",
		afterNone: "Nach deinem nächsten Lauf zeigt PACE hier, wie viel du ausgleichen solltest.",
		afterText: (ml, loss) =>
			`Gleiche etwa ${ml} nach und nach in den nächsten 2 bis 4 Stunden aus (du hast rund ${loss} Schweiß verloren).`,
		afterLog: "Ausgleich eintragen",
		rateBy: (rate, personal) =>
			personal
				? `Laut deinem Wiegen: ${rate}/h Schweiß`
				: `Geschätzt aus deinem Pace und dem Wetter: ${rate}/h Schweiß`,
		sweatTitle: "Deine Schweißrate",
		sweatText:
			"Wieg dich vor und nach einem Lauf (ohne nasse Kleidung) und notiere, wie viel du getrunken hast. PACE berechnet, wie viel du pro Stunde schwitzt.",
		sweatNone: "Noch kein Wiegen.",
		sweatAdd: "Wiegen eintragen",
		sweatItem: (rate, minutes) => `${rate}/h · ${minutes}-Min.-Lauf`,
		sweatInvalid: "Die Zahlen passen nicht. Prüf die Gewichte und die Dauer.",
		remindersTitle: "Erinnerungen",
		remindersOn: "Erinnerungen von Buddy",
		every: "Alle",
		window: (start, end) => `Von ${start} bis ${end}`,
		startAt: "Beginnt um",
		endAt: "Endet um",
		postRun: "Ausgleichs-Hinweis nach dem Lauf",
		quiet: "Nie vor 7 Uhr und nie nach 22 Uhr.",
		profileTitle: "Deine Daten",
		weight: "Gewicht",
		height: "Größe",
		age: "Alter",
		notInformed: "nicht angegeben",
		editData: "Daten bearbeiten",
		restriction: "Ich habe eine ärztliche Vorgabe zum Trinken",
		restrictionNote: "Vorgabe (optional)",
		restrictionHelp:
			"Mit ärztlicher Vorgabe (Nieren, Herz, andere) halte dich immer an das, was dein Arzt gesagt hat.",
		save: "Speichern",
		cancel: "Abbrechen",
		amountTitle: "Wie viel hast du getrunken?",
		amountLabel: "Milliliter",
		bodyTitle: "Deine Daten",
		weightLabel: "Gewicht (kg)",
		heightLabel: "Größe (cm)",
		preKg: "Gewicht vorher (kg)",
		postKg: "Gewicht nachher (kg)",
		minutes: "Dauer (Min.)",
		fluidMl: "Währenddessen getrunken (ml)",
		disclaimer:
			"PACE HYDRATION bietet Tracking und Schätzungen zum Trinken, keine Diagnose oder Behandlung. Trink nicht mehr, als dein Durst verlangt. Im Zweifel frag eine medizinische Fachkraft.",
		saved: "Eingetragen",
		kinds: { pre: " · vor dem Lauf", during: " · während des Laufs", post: " · Ausgleich" },
		ageValue: (age) => `${age} Jahre`,
		hourEarlier: (label) => `${label}: eine Stunde früher`,
		hourLater: (label) => `${label}: eine Stunde später`,
	},
	"it-IT": {
		todayLabel: "Oggi",
		of: (target) => `su circa ${target}`,
		remaining: (ml) => `Mancano ${ml} alla stima di oggi`,
		reached: "Hai raggiunto la stima di oggi. Ora bevi quando hai sete.",
		restricted:
			"Hai indicato un'indicazione medica: l'app non mostra un obiettivo, solo quello che registri.",
		estimateFrom: (base, runs) =>
			runs
				? `Base del giorno ${base} + reintegro delle corse ${runs}`
				: `Base del giorno ${base} (nessuna corsa oggi)`,
		noWeight: "Inserisci il tuo peso perché la stima sia su misura per te.",
		addTitle: "Registra acqua",
		other: "Altro",
		logTitle: "Registrazioni di oggi",
		logTotal: "Totale di oggi",
		logEmpty: "Ancora nessuna registrazione oggi. Tocca un bicchiere qui sopra.",
		remove: "Elimina registrazione",
		weekTitle: "Ultimi 7 giorni",
		runTitle: "Idratazione e corsa",
		before: "Prima",
		during: "Durante",
		after: "Dopo",
		beforeText: (min, max) =>
			`Circa ${min}-${max}, tra 2 e 4 ore prima di correre. Se l'urina è ben chiara, sei a posto.`,
		duringNone: "Le corse fino a 45 min di solito non richiedono acqua a metà. Bevi se hai sete.",
		duringSips: "Porta acqua e bevi a sorsi secondo la sete, soprattutto col caldo.",
		duringPlan:
			"Corsa lunga: pianifica l'acqua lungo il percorso e bevi secondo la sete, senza superare quello che perdi col sudore.",
		afterNone: "Dopo la prossima corsa, PACE ti mostra qui quanto reintegrare.",
		afterText: (ml, loss) =>
			`Reintegra circa ${ml} poco alla volta nelle prossime 2-4 ore (hai perso circa ${loss} di sudore).`,
		afterLog: "Registra reintegro",
		rateBy: (rate, personal) =>
			personal
				? `Dalla tua pesata: ${rate}/h di sudore`
				: `Stimato dal tuo passo e dal meteo: ${rate}/h di sudore`,
		sweatTitle: "Il tuo tasso di sudorazione",
		sweatText:
			"Pesati prima e dopo una corsa (senza vestiti bagnati) e annota quanto hai bevuto. PACE calcola quanto sudi all'ora.",
		sweatNone: "Ancora nessuna pesata.",
		sweatAdd: "Fai la pesata",
		sweatItem: (rate, minutes) => `${rate}/h · corsa di ${minutes} min`,
		sweatInvalid: "I numeri non tornano. Controlla i pesi e la durata.",
		remindersTitle: "Promemoria",
		remindersOn: "Promemoria di Buddy",
		every: "Ogni",
		window: (start, end) => `Dalle ${start} alle ${end}`,
		startAt: "Inizia alle",
		endAt: "Finisce alle",
		postRun: "Avviso di reintegro dopo la corsa",
		quiet: "Mai prima delle 7 né dopo le 22.",
		profileTitle: "I tuoi dati",
		weight: "Peso",
		height: "Altezza",
		age: "Età",
		notInformed: "non indicato",
		editData: "Modifica dati",
		restriction: "Ho un'indicazione medica sui liquidi",
		restrictionNote: "Indicazione (facoltativa)",
		restrictionHelp:
			"Con un'indicazione medica (reni, cuore, altro), segui sempre quello che ti ha detto il medico.",
		save: "Salva",
		cancel: "Annulla",
		amountTitle: "Quanto hai bevuto?",
		amountLabel: "Millilitri",
		bodyTitle: "I tuoi dati",
		weightLabel: "Peso (kg)",
		heightLabel: "Altezza (cm)",
		preKg: "Peso prima (kg)",
		postKg: "Peso dopo (kg)",
		minutes: "Durata (min)",
		fluidMl: "Bevuto durante (ml)",
		disclaimer:
			"PACE HYDRATION offre monitoraggio e stime di idratazione, non diagnosi né cura. Non sforzarti di bere oltre la sete. In caso di dubbi, rivolgiti a un professionista sanitario.",
		saved: "Registrato",
		kinds: { pre: " · prima della corsa", during: " · durante la corsa", post: " · reintegro" },
		ageValue: (age) => `${age} anni`,
		hourEarlier: (label) => `${label}: un'ora prima`,
		hourLater: (label) => `${label}: un'ora dopo`,
	},
};

// Domingo primeiro
export const DAY_LETTERS_TRANSLATIONS: ICopyTranslations<typeof DAY_LETTERS_PT> = {
	"en-US": ["S", "M", "T", "W", "T", "F", "S"],
	"es-ES": ["D", "L", "M", "X", "J", "V", "S"],
	"fr-FR": ["D", "L", "M", "M", "J", "V", "S"],
	"de-DE": ["S", "M", "D", "M", "D", "F", "S"],
	"it-IT": ["D", "L", "M", "M", "G", "V", "S"],
};

export const SETUP_TRANSLATIONS: ICopyTranslations<typeof SETUP_PT> = {
	"en-US": {
		back: "Back",
		kicker: (step, total) => `STEP ${String(step)} OF ${String(total)} · YOUR DETAILS`,
		next: "Continue",
		done: "Done",
		hint: "← slide the ruler →",
	},
	"es-ES": {
		back: "Volver",
		kicker: (step, total) => `PASO ${String(step)} DE ${String(total)} · TUS DATOS`,
		next: "Continuar",
		done: "Terminar",
		hint: "← desliza la regla →",
	},
	"fr-FR": {
		back: "Retour",
		kicker: (step, total) => `ÉTAPE ${String(step)} SUR ${String(total)} · VOS DONNÉES`,
		next: "Continuer",
		done: "Terminer",
		hint: "← faites glisser la règle →",
	},
	"de-DE": {
		back: "Zurück",
		kicker: (step, total) => `SCHRITT ${String(step)} VON ${String(total)} · DEINE DATEN`,
		next: "Weiter",
		done: "Fertig",
		hint: "← Lineal verschieben →",
	},
	"it-IT": {
		back: "Indietro",
		kicker: (step, total) => `PASSO ${String(step)} DI ${String(total)} · I TUOI DATI`,
		next: "Continua",
		done: "Fine",
		hint: "← scorri il righello →",
	},
};

// Mesma ordem dos passos: peso, altura, idade e saúde
export const SETUP_STEPS_TRANSLATIONS: ICopyTranslations<typeof SETUP_STEPS_PT> = {
	"en-US": [
		{
			label: "Weight",
			title: "How much do you weigh?",
			lead: "With your weight, Buddy works out how much water you need during the day and after each run.",
		},
		{
			label: "Height",
			title: "How tall are you?",
			lead: "It stays in your PACE HYDRATION profile, along with your weight.",
		},
		{
			label: "Age",
			title: "How old are you?",
			lead: "If your date of birth is in your profile, your age is already right. Just adjust it if needed.",
			unit: "years",
		},
		{
			label: "Health",
			title: "Any medical guidance?",
			lead: "If a doctor has advised you on how much to drink (kidneys, heart and others), the app shows no goal: only your log.",
		},
	],
	"es-ES": [
		{
			label: "Peso",
			title: "¿Cuánto pesas?",
			lead: "Con tu peso, Buddy calcula cuánta agua necesitas en el día y después de cada carrera.",
		},
		{
			label: "Altura",
			title: "¿Cuánto mides?",
			lead: "Queda en tu perfil de PACE HYDRATION, junto con el peso.",
		},
		{
			label: "Edad",
			title: "¿Cuántos años tienes?",
			lead: "Si tu fecha de nacimiento está en tu registro, la edad ya viene bien. Solo ajústala si hace falta.",
			unit: "años",
		},
		{
			label: "Salud",
			title: "¿Alguna indicación médica?",
			lead: "Si un médico ya te indicó cuánto beber (riñones, corazón y otros), la app no muestra meta: solo el registro.",
		},
	],
	"fr-FR": [
		{
			label: "Poids",
			title: "Combien pesez-vous ?",
			lead: "Avec votre poids, Buddy calcule combien d'eau il vous faut dans la journée et après chaque course.",
		},
		{
			label: "Taille",
			title: "Quelle est votre taille ?",
			lead: "Elle reste dans votre profil PACE HYDRATION, avec votre poids.",
		},
		{
			label: "Âge",
			title: "Quel âge avez-vous ?",
			lead: "Si votre date de naissance est dans votre profil, l'âge est déjà bon. Ajustez-le si besoin.",
			unit: "ans",
		},
		{
			label: "Santé",
			title: "Un avis médical ?",
			lead: "Si un médecin vous a déjà conseillé sur la quantité à boire (reins, cœur et autres), l'app n'affiche pas d'objectif : seulement l'enregistrement.",
		},
	],
	"de-DE": [
		{
			label: "Gewicht",
			title: "Wie viel wiegst du?",
			lead: "Mit deinem Gewicht berechnet Buddy, wie viel Wasser du am Tag und nach jedem Lauf brauchst.",
		},
		{
			label: "Größe",
			title: "Wie groß bist du?",
			lead: "Sie bleibt in deinem PACE HYDRATION-Profil, zusammen mit dem Gewicht.",
		},
		{
			label: "Alter",
			title: "Wie alt bist du?",
			lead: "Steht dein Geburtsdatum in deinem Profil, stimmt das Alter schon. Pass es nur an, wenn nötig.",
			unit: "Jahre",
		},
		{
			label: "Gesundheit",
			title: "Eine ärztliche Vorgabe?",
			lead: "Hat dir ein Arzt gesagt, wie viel du trinken sollst (Nieren, Herz und anderes), zeigt die App kein Ziel: nur deine Einträge.",
		},
	],
	"it-IT": [
		{
			label: "Peso",
			title: "Quanto pesi?",
			lead: "Con il tuo peso Buddy calcola quanta acqua ti serve durante il giorno e dopo ogni corsa.",
		},
		{
			label: "Altezza",
			title: "Quanto sei alto?",
			lead: "Resta nel tuo profilo PACE HYDRATION, insieme al peso.",
		},
		{
			label: "Età",
			title: "Quanti anni hai?",
			lead: "Se la data di nascita è nel tuo profilo, l'età è già giusta. Modificala solo se serve.",
			unit: "anni",
		},
		{
			label: "Salute",
			title: "Qualche indicazione medica?",
			lead: "Se un medico ti ha già indicato quanto bere (reni, cuore e altro), l'app non mostra un obiettivo: solo le registrazioni.",
		},
	],
};
