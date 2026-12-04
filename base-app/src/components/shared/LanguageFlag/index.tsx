import React from "react";
import { Pressable, Text, View } from "react-native";

import { GlassSurface, Icon, Sheet } from "@/components/pace";
import { useTheme } from "@/theme";
import { SUPPORTED_LOCALES } from "@/i18n";

import { LANGUAGE_FLAGS, LANGUAGE_LABELS } from "../LanguageSwitcher/constants";
import { useLanguageSwitcher } from "../LanguageSwitcher/hooks";

import { createLanguageFlagStyles } from "./styles";

export const LANGUAGE_FLAG_COPY = {
	title: "Idioma · Language",
	open: "Trocar o idioma · Change language",
} as const;

interface ILanguageFlagProps {
	size?: number;
}

// Bandeirinha no canto de cima das telas principais: toca e escolhe a língua
// (o app inteiro muda na hora). O nome de cada língua fica na própria língua.
export const LanguageFlag: React.FC<ILanguageFlagProps> = ({ size = 44 }) => {
	const { theme } = useTheme();
	const switcher = useLanguageSwitcher();
	const styles = createLanguageFlagStyles(theme, size);

	return (
		<>
			<Pressable
				onPress={switcher.openModal}
				accessibilityRole="button"
				accessibilityLabel={LANGUAGE_FLAG_COPY.open}
				testID="language-flag"
			>
				<GlassSurface appearance={styles.appearance} radius={size / 2} style={styles.surface}>
					<Text style={styles.flag}>{LANGUAGE_FLAGS[switcher.currentLanguage] as string | undefined ?? "🌐"}</Text>
				</GlassSurface>
			</Pressable>
			<Sheet
				open={switcher.isModalOpen}
				title={LANGUAGE_FLAG_COPY.title}
				onClose={switcher.closeModal}
				testID="language-sheet"
			>
				<View style={styles.list}>
					{SUPPORTED_LOCALES.map((locale) => (
						<Pressable
							key={locale}
							style={[styles.row, locale === switcher.currentLanguage ? styles.rowOn : null]}
							onPress={() => {
								switcher.handleLanguageChange(locale);
							}}
							accessibilityRole="button"
							accessibilityLabel={LANGUAGE_LABELS[locale]}
							testID={`language-${locale}`}
						>
							<Text style={styles.rowFlag}>{LANGUAGE_FLAGS[locale]}</Text>
							<Text style={styles.rowLabel}>{LANGUAGE_LABELS[locale]}</Text>
							{locale === switcher.currentLanguage ? (
								<Icon name="check" size={20} color={styles.checkColor} />
							) : null}
						</Pressable>
					))}
				</View>
			</Sheet>
		</>
	);
};
