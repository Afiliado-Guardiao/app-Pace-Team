import { Pedometer } from "expo-sensors";

// Passos contados pelo próprio iPhone (Movimento e Condicionamento). Lê pelo
// intervalo de tempo: funciona mesmo se o app ficou em segundo plano.
export const askMotionAccess = async (): Promise<boolean> => {
	try {
		if (!(await Pedometer.isAvailableAsync())) return false;
		return (await Pedometer.requestPermissionsAsync()).granted;
	} catch {
		return false;
	}
};

export const stepsBetween = async (start: number, end: number): Promise<number> => {
	if (end <= start) return 0;
	try {
		return (await Pedometer.getStepCountAsync(new Date(start), new Date(end))).steps;
	} catch {
		return 0;
	}
};
