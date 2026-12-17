import { useState } from "react";
import { LanguageMenu } from "@/components/LanguageMenu";
import { SettingsPage } from "@/components/SettingsPage";
import { ShoppingList } from "@/components/ShoppingList";
import { ThemeMenu } from "@/components/ThemeMenu";
import { UserMenu } from "@/components/UserMenu";
import { useI18n } from "@/i18n/I18nProvider";

export default function App() {
	const { t } = useI18n();
	const [page, setPage] = useState<"home" | "settings">("home");

	return (
		<main className="mx-auto min-h-screen max-w-xl space-y-6 p-6">
			<header className="space-y-4">
				<div className="flex items-center justify-end gap-1">
					<LanguageMenu />
					<ThemeMenu />
					<UserMenu onSettings={() => setPage("settings")} />
				</div>
				{page === "home" && (
					<>
						<p className="flex items-center gap-2 text-sm font-bold tracking-wide text-primary">
							<img src="/logo.svg" alt="" className="size-6" />
							<span className="text-foreground">{t("appName")}</span>
						</p>
						<h1 className="text-4xl font-bold tracking-tight">{t("title")}</h1>
					</>
				)}
			</header>
			{page === "home" ? (
				<ShoppingList />
			) : (
				<SettingsPage onBack={() => setPage("home")} />
			)}
		</main>
	);
}
