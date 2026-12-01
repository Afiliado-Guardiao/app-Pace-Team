// Quando pedir a avaliação da App Store (a janelinha oficial da Apple):
// logo depois de uma corrida boa, para quem já usa o app, sem insistir.
export const REVIEW_RULES = {
	// Corrida de pelo menos 1 km que o servidor não recusou
	minKm: 1,
	// Já tem esta e mais uma corrida salva (conhece o app)
	minRuns: 2,
	// Uma vez a cada 60 dias, no máximo (a Apple ainda limita a 3 por ano)
	cooldownMs: 60 * 24 * 60 * 60 * 1000,
	// Deixa o resumo da corrida aparecer antes da janelinha
	delayMs: 2500,
} as const;

export interface IReviewMoment {
	km: number;
	status: "pending" | "valid" | "invalid";
	totalRuns: number;
	lastAskedAt: number | null;
	now: number;
}

export const shouldAskReview = (m: IReviewMoment): boolean =>
	m.km >= REVIEW_RULES.minKm &&
	m.status !== "invalid" &&
	m.totalRuns >= REVIEW_RULES.minRuns &&
	(m.lastAskedAt === null || m.now - m.lastAskedAt >= REVIEW_RULES.cooldownMs);
