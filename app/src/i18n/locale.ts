export const LOCALES = ["en", "pt"] as const;
export type Locale = (typeof LOCALES)[number];

export const STORAGE_KEY = "locale";

export function detectLocale(
	stored: string | null,
	browserLanguage: string,
): Locale {
	const stored_ = LOCALES.find((locale) => locale === stored);
	if (stored_) return stored_;
	return browserLanguage.toLowerCase().startsWith("pt") ? "pt" : "en";
}
