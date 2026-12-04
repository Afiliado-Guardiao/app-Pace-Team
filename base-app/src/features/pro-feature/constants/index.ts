import { localize } from "@/i18n";

import { PRO_FEATURE_TRANSLATIONS, PRO_FEATURES_TRANSLATIONS } from "./translations";

export type IProFeatureKey = "ai" | "studio" | "analytics" | "hydration";

export interface IProFeatureInfo {
	icon: string;
	title: string;
	tagline: string;
	bullets: readonly string[];
	why: string;
}

// O que cada recurso Pro faz (a tela que o Free vê antes de assinar)
// Textos em português (base); as outras línguas ficam em translations.ts
export const PRO_FEATURES_PT: Record<IProFeatureKey, IProFeatureInfo> = {
	ai: {
		icon: "sparkles",
		title: "PACE AI",
		tagline: "O Buddy vira seu parceiro de treino e responde sobre as suas corridas.",
		bullets: [
			"Resumo da sua semana e do mês",
			"Mostra se você está evoluindo no pace e na distância",
			"Compara corridas e acha a sua melhor",
			"Sugere metas e o que focar na próxima semana",
			"Mostra quem da equipe precisa de uma força",
			"Converse por texto ou por voz",
		],
		why: "Ele usa só as corridas registradas no PACE TEAM: não inventa números e não substitui médico nem treinador.",
	},
	studio: {
		icon: "palette",
		title: "PACE BUDDY STUDIO",
		tagline: "Deixe o seu Buddy com a sua cara.",
		bullets: [
			"Skins exclusivas",
			"Acessórios cosméticos Premium",
			"Efeitos e animações especiais",
			"Temas e combinações de cores",
			"Pré-visualização antes de aplicar",
		],
		why: "Tudo o que você conquista correndo continua grátis e seu. O Studio é só estilo, sem vantagem no ranking.",
	},
	analytics: {
		icon: "chart-column",
		title: "PACE TEAM ANALYTICS",
		tagline: "A equipe inteira em números fáceis de entender.",
		bullets: [
			"Quilômetros da semana e do mês",
			"Comparação com o período anterior",
			"Quem correu e com que frequência",
			"Quanto falta para alcançar a rival",
			"Evolução da equipe no ranking",
		],
		why: "Ajuda o capitão a montar a estratégia. Mostra mais informação, mas não muda pontos nem resultados.",
	},
	hydration: {
		icon: "droplets",
		title: "PACE HYDRATION",
		tagline:
			"Sua hidratação acompanha seu ritmo. Orientações personalizadas para sua rotina e suas corridas.",
		bullets: [
			"Estimativa diária pelo seu peso e pelas suas corridas",
			"Registro rápido de cada copo, com o progresso do dia",
			"O que fazer antes, durante e depois de correr",
			"Sua taxa de suor pela pesagem antes e depois",
			"Lembretes do Buddy nos horários que você escolher",
			"Barrinha de água no cartão do Bud e resposta pela Siri",
		],
		why: "São estimativas de acompanhamento, não prescrição médica. Quem tem restrição de líquidos segue a orientação do seu médico.",
	},
};

export const PRO_FEATURES = localize(PRO_FEATURES_PT, PRO_FEATURES_TRANSLATIONS);

export const PRO_FEATURE_PT = {
	inPro: "DISPONÍVEL NO PACE TEAM PRO",
	cta: "Conhecer o Team Pro",
	unlocked: "LIBERADO PARA A SUA EQUIPE",
	soon: "Este recurso chega numa próxima atualização do app. O Pro da sua equipe já está garantido.",
	seePlan: "Ver o meu Team Pro",
	openNow: "Abrir agora",
	backToApp: "Voltar ao app",
} as const;

export const PRO_FEATURE_COPY = localize(PRO_FEATURE_PT, PRO_FEATURE_TRANSLATIONS);
