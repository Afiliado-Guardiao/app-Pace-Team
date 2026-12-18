import { i18n } from "./config";
import { IS_ANDROID, toDeviceWord } from "./deviceWord";
import { ILocale } from "./types";

// Tradução de um objeto de textos: mesma forma do português, tudo opcional
// (o que faltar aparece em português). Funções (textos com números) também.
export type ITranslation<T> = T extends string
	? string
	: T extends (...args: infer A) => string
		? (...args: A) => string
		: T extends readonly (infer U)[]
			? readonly ITranslation<U>[]
			: T extends object
				? { readonly [K in keyof T]?: ITranslation<T[K]> }
				: T;

export type ICopyTranslations<T> = Partial<Record<Exclude<ILocale, "pt-BR">, ITranslation<T>>>;

const currentLocale = (): ILocale => (i18n.language || "pt-BR") as ILocale;

const isObject = (v: unknown): v is object => typeof v === "object" && v !== null;

const proxyOf = <T extends object>(pt: T, pick: () => unknown): T =>
	new Proxy(pt, {
		get(target, key, receiver) {
			const value: unknown = Reflect.get(target, key, receiver);
			if (typeof key === "symbol") return value;
			const tr = pick();
			const translated = isObject(tr) ? (tr as Record<string, unknown>)[key] : undefined;
			if (typeof value === "string") {
				return toDeviceWord(typeof translated === "string" ? translated : value, currentLocale());
			}
			if (typeof value === "function") {
				const fn = (typeof translated === "function" ? translated : value) as (
					...args: unknown[]
				) => unknown;
				// No iPhone a função volta igual (nada muda lá)
				if (!IS_ANDROID) return fn;
				// function (não seta): mantém o "this" — listas de textos usam
				// .map/.filter pelo Proxy e o método precisa saber qual lista é
				return function (this: unknown, ...args: unknown[]) {
					const out = Reflect.apply(fn, this, args);
					return typeof out === "string" ? toDeviceWord(out, currentLocale()) : out;
				};
			}
			if (isObject(value)) return proxyOf(value, () => translated);
			return value;
		},
	});

// Textos de uma tela em português + as traduções. O texto é escolhido na hora
// em que a tela lê (o app inteiro é redesenhado ao trocar a língua).
export const localize = <T extends object>(pt: T, translations: ICopyTranslations<T>): T =>
	proxyOf(pt, () => {
		const locale = currentLocale();
		return locale === "pt-BR" ? undefined : translations[locale];
	});

const isPlain = (v: unknown): v is Record<string, unknown> => isObject(v) && !Array.isArray(v);

// Junta textos: o que vier em "extra" troca o da base, nível por nível
const mergeTexts = (base: unknown, extra: unknown): unknown => {
	if (!isPlain(base) || !isPlain(extra)) return extra ?? base;
	const out: Record<string, unknown> = { ...base };
	for (const [key, value] of Object.entries(extra)) out[key] = mergeTexts(base[key], value);
	return out;
};

// Textos que mudam só no Android (ex.: Apple → Google Play), em cada língua
export interface IAndroidCopy<T> {
	pt: ITranslation<T>;
	translations: ICopyTranslations<T>;
}

// No iPhone volta exatamente o localize de sempre; no Android, os mesmos
// textos com as trocas de "android" por cima
export const localizeWithAndroid = <T extends object>(
	pt: T,
	translations: ICopyTranslations<T>,
	android: IAndroidCopy<T>,
): T => {
	if (!IS_ANDROID) return localize(pt, translations);
	const locales = Object.keys(translations) as (keyof ICopyTranslations<T>)[];
	const merged: ICopyTranslations<T> = {};
	for (const locale of locales) {
		merged[locale] = mergeTexts(
			translations[locale],
			android.translations[locale],
		) as ICopyTranslations<T>[typeof locale];
	}
	return localize(mergeTexts(pt, android.pt) as T, merged);
};

// Um texto solto (fora de um objeto de textos)
export const pickText = (pt: string, translations: Partial<Record<ILocale, string>>): string =>
	toDeviceWord(translations[currentLocale()] ?? pt, currentLocale());

// Separador decimal da língua: inglês usa ponto (5.20 km); as outras, vírgula
export const decimalMark = (): string => (currentLocale() === "en-US" ? "." : ",");
