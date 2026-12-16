import {
	createContext,
	type ReactNode,
	useContext,
	useEffect,
	useState,
} from "react";
import en from "./en.json";
import { detectLocale, type Locale, STORAGE_KEY } from "./locale";
import pt from "./pt.json";
import { type MessageKey, type Messages, translate } from "./translate";

const dictionaries: Record<Locale, Messages> = { en, pt };

type I18n = {
	t: (key: MessageKey, params?: Record<string, string>) => string;
	locale: Locale;
	setLocale: (locale: Locale) => void;
};

const I18nContext = createContext<I18n | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
	const [locale, setLocale] = useState<Locale>(() =>
		detectLocale(localStorage.getItem(STORAGE_KEY), navigator.language),
	);

	useEffect(() => {
		localStorage.setItem(STORAGE_KEY, locale);
		document.documentElement.lang = locale;
	}, [locale]);

	return (
		<I18nContext
			value={{
				t: (key, params) => translate(dictionaries[locale], key, params),
				locale,
				setLocale,
			}}
		>
			{children}
		</I18nContext>
	);
}

export function useI18n() {
	const context = useContext(I18nContext);
	if (!context) throw new Error("useI18n must be used inside I18nProvider");
	return context;
}
