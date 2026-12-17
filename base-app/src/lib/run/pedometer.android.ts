import { Pedometer } from "expo-sensors";

// Android: o sistema não deixa ler os passos de um intervalo passado (só o
// iPhone faz isso). Então o app escuta o contador de passos enquanto está
// aberto e guarda o total com a hora, para responder "quantos passos entre A e B".
interface ISample {
	at: number;
	total: number;
}

// Guarda só o necessário para uma corrida longa (1 amostra por evento)
const MAX_SAMPLES = 20_000;

let samples: ISample[] = [];
let subscription: { remove: () => void } | null = null;

const startWatching = (): void => {
	if (subscription) return;
	samples = [{ at: Date.now(), total: 0 }];
	subscription = Pedometer.watchStepCount(({ steps }) => {
		samples.push({ at: Date.now(), total: steps });
		if (samples.length > MAX_SAMPLES) samples = samples.slice(-MAX_SAMPLES);
	});
};

// Total contado até o instante t (a última amostra antes dele)
const totalAt = (t: number): number => {
	let total = 0;
	for (const sample of samples) {
		if (sample.at > t) break;
		total = sample.total;
	}
	return total;
};

export const askMotionAccess = async (): Promise<boolean> => {
	try {
		if (!(await Pedometer.isAvailableAsync())) return false;
		const granted = (await Pedometer.requestPermissionsAsync()).granted;
		if (granted) startWatching();
		return granted;
	} catch {
		return false;
	}
};

export const stepsBetween = (start: number, end: number): Promise<number> => {
	if (end <= start) return Promise.resolve(0);
	return Promise.resolve(Math.max(0, totalAt(end) - totalAt(start)));
};
