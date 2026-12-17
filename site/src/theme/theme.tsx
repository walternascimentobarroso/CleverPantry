"use client";

import { createContext, useContext, useEffect, useState } from "react";

export type Theme = "light" | "dark" | "system";

export const THEME_STORAGE_KEY = "theme";

const SYSTEM_QUERY = "(prefers-color-scheme: dark)";

const ThemeContext = createContext<{
	theme: Theme;
	setTheme: (theme: Theme) => void;
}>({ theme: "system", setTheme: () => {} });

function parseTheme(value: string | null): Theme {
	return value === "light" || value === "dark" ? value : "system";
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
	const [theme, setThemeState] = useState<Theme>("system");

	useEffect(() => {
		setThemeState(parseTheme(localStorage.getItem(THEME_STORAGE_KEY)));
	}, []);

	useEffect(() => {
		const media = window.matchMedia(SYSTEM_QUERY);
		const apply = () =>
			document.documentElement.classList.toggle(
				"dark",
				theme === "dark" || (theme === "system" && media.matches),
			);
		apply();
		media.addEventListener("change", apply);
		return () => media.removeEventListener("change", apply);
	}, [theme]);

	const setTheme = (next: Theme) => {
		localStorage.setItem(THEME_STORAGE_KEY, next);
		setThemeState(next);
	};

	return (
		<ThemeContext.Provider value={{ theme, setTheme }}>
			{children}
		</ThemeContext.Provider>
	);
}

export const useTheme = () => useContext(ThemeContext);

// Corre antes da hidratação para a página não piscar em branco no modo escuro
export const THEME_INIT_SCRIPT = `(function(){var t=localStorage.getItem("${THEME_STORAGE_KEY}");var d=t==="dark"||(t!=="light"&&matchMedia("${SYSTEM_QUERY}").matches);document.documentElement.classList.toggle("dark",d)})()`;
