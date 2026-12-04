import { localize } from "@/i18n";

import {
	BUDDY_SCREEN_TRANSLATIONS,
	SHORTCUT_STEPS_TRANSLATIONS,
	WEEK_DAYS_TRANSLATIONS,
} from "./translations";

// Textos da tela "Seu Buddy" (atalho e despertador), em português (base);
// as outras línguas ficam em translations.ts
export const BUDDY_SCREEN_PT = {
	title: "Seu Buddy",
	back: "Voltar",
	goals: (n: number): string => (n === 1 ? "1 meta cumprida" : `${String(n)} metas cumpridas`),
	shortcutLabel: "Atalho",
	shortcutTitle: "Dois toques atrás do celular",
	shortcutBody: "Ligue uma vez e o Buddy aparece na tela inicial, sem abrir o app.",
	shortcutDone:
		"Prefere um botão? Segure a tela inicial, toque em + e adicione o widget do PACE TEAM.",
	shortcutUnavailable: "O atalho e o widget funcionam no app instalado no iPhone.",
	openShortcuts: "Abrir Atalhos",
	allowAlways: "Permitir localização Sempre",
	alwaysOk: "Localização liberada para correr pelo atalho.",
	alwaysHint:
		"Para o Buddy medir a corrida sem abrir o app, a localização precisa estar em Sempre.",
	alarmLabel: "Despertador de corrida",
	alarmSwitch: "Buddy me acorda pra correr",
	alarmHint: "Na hora marcada o Buddy toca e aparece com o botão Correr agora.",
	// Botões − e + do horário (leitor de tela)
	less: (unit: string): string => `Menos ${unit}`,
	more: (unit: string): string => `Mais ${unit}`,
	units: { horas: "horas", minutos: "minutos" },
	// Cores e acessórios
	colorTitle: "Cor do Buddy",
	tierTitle: "Cores do ranking",
	tierNote:
		"Só libera a cor do seu nível atual no ranking semanal. Caiu de nível, o Buddy volta pra sua cor normal.",
	accTitle: "Acessórios",
	yourTier: "Seu nível",
	onlyTier: (name: string): string => `Só ${name}`,
	nothing: "Sem nada",
	wearing: "Usando",
	removeAll: "Tirar tudo",
	unlocked: "Liberado",
	crown: "Coroa",
	crownWearing: "Usando · tocar esconde",
	crownHidden: "Escondida",
	crownLeaderOnly: "Só o 1º da equipe",
} as const;

export const BUDDY_SCREEN_COPY = localize(BUDDY_SCREEN_PT, BUDDY_SCREEN_TRANSLATIONS);

export const SHORTCUT_STEPS_PT = [
	"No app Atalhos, toque em + › Adicionar Ação, procure Pace Buddy e escolha Chamar Pace Buddy. Toque em OK para salvar.",
	"Abra Ajustes › Acessibilidade › Toque › Tocar Atrás › Toque Duplo.",
	"Role até o fim da lista e, em Atalhos, escolha Chamar Pace Buddy.",
] as const;

export const SHORTCUT_STEPS = localize(SHORTCUT_STEPS_PT, SHORTCUT_STEPS_TRANSLATIONS);

// Domingo primeiro, como no calendário do iPhone
export const WEEK_DAYS_PT = ["D", "S", "T", "Q", "Q", "S", "S"] as const;

export const WEEK_DAYS = localize(WEEK_DAYS_PT, WEEK_DAYS_TRANSLATIONS);

export const ALARM_MINUTE_STEP = 5;
