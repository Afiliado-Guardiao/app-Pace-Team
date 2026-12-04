// Esteira sem relógio: o iPhone conta os passos (sem GPS) e o atleta confirma
// a distância do painel. Mesmas regras do servidor (validate_run).
export const TREADMILL = {
	// Passada média de corrida (m): a estimativa é só a referência do limite
	strideM: 1.05,
	// O painel pode marcar até 30% a mais que a estimativa pelos passos
	maxOver: 1.3,
	// Esteira só com o iPhone vale metade dos pontos
	pointsFactor: 0.5,
} as const;

export const stepsToKm = (steps: number): number => Math.max(0, steps) * (TREADMILL.strideM / 1000);

// O máximo que o atleta pode confirmar (arredondado para baixo, 2 casas)
export const maxTreadmillKm = (estimatedKm: number): number =>
	Math.floor(estimatedKm * TREADMILL.maxOver * 100) / 100;

// "5,2" / "5.20" / " 5 " → 5.2 (null se não for um número positivo)
export const parseKm = (text: string): number | null => {
	const value = Number(text.trim().replace(",", "."));
	return Number.isFinite(value) && value > 0 ? Math.round(value * 100) / 100 : null;
};

export type ITreadmillKmCheck = "ok" | "empty" | "tooFar";

export const checkTreadmillKm = (km: number | null, estimatedKm: number): ITreadmillKmCheck => {
	if (km === null) return "empty";
	return km > maxTreadmillKm(estimatedKm) ? "tooFar" : "ok";
};
