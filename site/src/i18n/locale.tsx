"use client";

import { createContext, useContext, useEffect, useState } from "react";

const LOCALES = ["en", "pt"] as const;

export type Locale = (typeof LOCALES)[number];

export type Messages<T> = Record<Locale, T>;

const STORAGE_KEY = "locale";

function detectLocale(stored: string | null, browserLanguage: string): Locale {
	const storedLocale = LOCALES.find((locale) => locale === stored);
	if (storedLocale) return storedLocale;
	return browserLanguage.toLowerCase().startsWith("pt") ? "pt" : "en";
}

const LocaleContext = createContext<{
	locale: Locale;
	setLocale: (locale: Locale) => void;
}>({ locale: "en", setLocale: () => {} });

export function LocaleProvider({ children }: { children: React.ReactNode }) {
	const [locale, setLocaleState] = useState<Locale>("en");
	useEffect(() => {
		setLocaleState(
			detectLocale(localStorage.getItem(STORAGE_KEY), navigator.language),
		);
	}, []);
	useEffect(() => {
		document.documentElement.lang = locale;
	}, [locale]);
	const setLocale = (next: Locale) => {
		localStorage.setItem(STORAGE_KEY, next);
		setLocaleState(next);
	};
	return (
		<LocaleContext.Provider value={{ locale, setLocale }}>
			{children}
		</LocaleContext.Provider>
	);
}

export const useLocale = () => useContext(LocaleContext);
