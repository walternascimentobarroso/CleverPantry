"use client";

import { createContext, useContext, useEffect, useState } from "react";

export type Locale = "en" | "pt";

export type Messages<T> = Record<Locale, T>;

const LocaleContext = createContext<{
	locale: Locale;
	setLocale: (locale: Locale) => void;
}>({ locale: "en", setLocale: () => {} });

export function LocaleProvider({ children }: { children: React.ReactNode }) {
	const [locale, setLocale] = useState<Locale>("en");
	useEffect(() => {
		document.documentElement.lang = locale;
	}, [locale]);
	return (
		<LocaleContext.Provider value={{ locale, setLocale }}>
			{children}
		</LocaleContext.Provider>
	);
}

export const useLocale = () => useContext(LocaleContext);
