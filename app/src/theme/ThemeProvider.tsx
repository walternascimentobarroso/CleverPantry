import {
	createContext,
	type ReactNode,
	useContext,
	useEffect,
	useState,
} from "react";
import {
	detectTheme,
	isDark,
	nextTheme,
	THEME_STORAGE_KEY,
	type Theme,
} from "./theme";

type ThemeContextValue = {
	theme: Theme;
	cycleTheme: () => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

const systemQuery = "(prefers-color-scheme: dark)";

export function ThemeProvider({ children }: { children: ReactNode }) {
	const [theme, setTheme] = useState<Theme>(() =>
		detectTheme(localStorage.getItem(THEME_STORAGE_KEY)),
	);

	useEffect(() => {
		localStorage.setItem(THEME_STORAGE_KEY, theme);
		const media = window.matchMedia(systemQuery);
		const apply = () =>
			document.documentElement.classList.toggle(
				"dark",
				isDark(theme, media.matches),
			);
		apply();
		media.addEventListener("change", apply);
		return () => media.removeEventListener("change", apply);
	}, [theme]);

	return (
		<ThemeContext
			value={{ theme, cycleTheme: () => setTheme(nextTheme(theme)) }}
		>
			{children}
		</ThemeContext>
	);
}

export function useTheme() {
	const context = useContext(ThemeContext);
	if (!context) throw new Error("useTheme must be used inside ThemeProvider");
	return context;
}
