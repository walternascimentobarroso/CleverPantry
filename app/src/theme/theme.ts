export const THEMES = ["light", "dark", "system"] as const;
export type Theme = (typeof THEMES)[number];

export const THEME_STORAGE_KEY = "theme";

export function detectTheme(stored: string | null): Theme {
	return THEMES.find((theme) => theme === stored) ?? "system";
}

export function isDark(theme: Theme, systemPrefersDark: boolean): boolean {
	return theme === "dark" || (theme === "system" && systemPrefersDark);
}

export function nextTheme(theme: Theme): Theme {
	return THEMES[(THEMES.indexOf(theme) + 1) % THEMES.length];
}
