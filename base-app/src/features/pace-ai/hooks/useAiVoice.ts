import { useCallback, useRef, useState } from "react";

import { ExpoSpeechRecognitionModule, useSpeechRecognitionEvent } from "expo-speech-recognition";

import { IFloatingToastData } from "@/components/pace";
import { i18n } from "@/i18n";

import { VOICE_ERRORS } from "../constants";
import { addResult, dictationText, EMPTY_DICTATION } from "../utils/dictation";

import { IUseAiSpeakerReturn } from "./useAiSpeaker";

interface IUseAiVoiceReturn {
	isListening: boolean;
	heard: string;
	listen: () => void;
	stopListening: () => void;
	// Enviar com o microfone ligado: para de ouvir e devolve o que ele ouviu
	// (sem jogar de novo no campo depois)
	takeHeard: () => string;
}

// Microfone no próprio iPhone. A fala vira texto no campo (não envia
// sozinha: o atleta pensa, corrige e toca em Enviar). Quem usa o microfone
// passa a ouvir as respostas em voz alta (useAiSpeaker).
export const useAiVoice = (
	onHeard: (text: string) => void,
	showToast: (t: IFloatingToastData) => void,
	speaker: Pick<IUseAiSpeakerReturn, "stop" | "turnOn">,
): IUseAiVoiceReturn => {
	const [isListening, setIsListening] = useState(false);
	const [heard, setHeard] = useState("");
	// Trechos da fala desde que o microfone ligou (pausas não apagam nada)
	const dictRef = useRef(EMPTY_DICTATION);
	const skipRef = useRef(false);
	const { stop: stopSpeaking, turnOn } = speaker;

	useSpeechRecognitionEvent("start", () => {
		dictRef.current = EMPTY_DICTATION;
		setIsListening(true);
	});
	useSpeechRecognitionEvent("result", (event) => {
		const text = event.results[0]?.transcript ?? "";
		dictRef.current = addResult(dictRef.current, text, event.isFinal);
		setHeard(dictationText(dictRef.current));
	});
	useSpeechRecognitionEvent("end", () => {
		setIsListening(false);
		const text = dictationText(dictRef.current);
		dictRef.current = EMPTY_DICTATION;
		setHeard("");
		// Já foi enviado junto com a pergunta (takeHeard)
		if (skipRef.current) {
			skipRef.current = false;
			return;
		}
		if (text) onHeard(text);
	});
	useSpeechRecognitionEvent("error", (event) => {
		setIsListening(false);
		if (event.error === "not-allowed") showToast({ tone: "danger", ...VOICE_ERRORS.denied });
	});

	const listen = useCallback(() => {
		stopSpeaking();
		void (async () => {
			if (!ExpoSpeechRecognitionModule.isRecognitionAvailable()) {
				showToast({ tone: "danger", ...VOICE_ERRORS.unavailable });
				return;
			}
			const permission = await ExpoSpeechRecognitionModule.requestPermissionsAsync();
			if (!permission.granted) {
				showToast({ tone: "danger", ...VOICE_ERRORS.denied });
				return;
			}
			turnOn();
			// Contínuo: uma pausa para pensar não encerra; para no toque do microfone
			ExpoSpeechRecognitionModule.start({
				// Ditado na língua escolhida no app
				lang: i18n.language || "pt-BR",
				interimResults: true,
				continuous: true,
				addsPunctuation: true,
				requiresOnDeviceRecognition: ExpoSpeechRecognitionModule.supportsOnDeviceRecognition(),
			});
		})().catch(() => {
			showToast({ tone: "danger", ...VOICE_ERRORS.unavailable });
		});
	}, [showToast, stopSpeaking, turnOn]);

	return {
		isListening,
		heard,
		listen,
		stopListening: () => {
			ExpoSpeechRecognitionModule.stop();
		},
		takeHeard: () => {
			const text = dictationText(dictRef.current);
			skipRef.current = true;
			dictRef.current = EMPTY_DICTATION;
			setHeard("");
			ExpoSpeechRecognitionModule.stop();
			return text;
		},
	};
};
