import {
	MonitorIcon,
	MoonIcon,
	ShoppingBasketIcon,
	SunIcon,
} from "lucide-react";
import { ShoppingList } from "@/components/ShoppingList";
import { Button } from "@/components/ui/button";
import { Tooltip } from "@/components/ui/tooltip";
import { useI18n } from "@/i18n/I18nProvider";
import { LOCALES } from "@/i18n/locale";
import { useTheme } from "@/theme/ThemeProvider";

const THEME_ICONS = {
	light: SunIcon,
	dark: MoonIcon,
	system: MonitorIcon,
};

export default function App() {
	const { t, locale, setLocale } = useI18n();
	const { theme, cycleTheme } = useTheme();
	const ThemeIcon = THEME_ICONS[theme];

	return (
		<main className="mx-auto min-h-screen max-w-xl space-y-6 p-6">
			<header className="space-y-4">
				<div className="flex justify-end gap-1">
					{LOCALES.map((option) => (
						<Button
							key={option}
							size="sm"
							variant={option === locale ? "default" : "ghost"}
							onClick={() => setLocale(option)}
						>
							{option.toUpperCase()}
						</Button>
					))}
					<Tooltip label={t("theme", { name: t(theme) })}>
						<Button
							size="icon"
							variant="ghost"
							aria-label={t("theme", { name: t(theme) })}
							onClick={cycleTheme}
						>
							<ThemeIcon />
						</Button>
					</Tooltip>
				</div>
				<p className="flex items-center gap-2 text-sm font-bold tracking-wide text-primary">
					<ShoppingBasketIcon className="size-5" />
					<span className="text-foreground">{t("appName")}</span>
				</p>
				<h1 className="text-4xl font-bold tracking-tight">{t("title")}</h1>
			</header>
			<ShoppingList />
		</main>
	);
}
