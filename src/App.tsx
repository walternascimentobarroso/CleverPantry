import { ShoppingBasketIcon } from "lucide-react";
import { ShoppingList } from "@/components/ShoppingList";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/i18n/I18nProvider";
import { LOCALES } from "@/i18n/locale";

export default function App() {
	const { t, locale, setLocale } = useI18n();

	return (
		<main className="mx-auto min-h-screen max-w-md space-y-6 p-6">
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
