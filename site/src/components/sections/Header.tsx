"use client";

import { Button } from "@/components/ui/button";
import { type Locale, type Messages, useLocale } from "@/i18n/locale";
import { APP_URL } from "@/lib/links";
import { cn } from "@/lib/utils";

const messages: Messages<{
	features: string;
	howItWorks: string;
	faq: string;
	openApp: string;
	language: string;
}> = {
	en: {
		features: "Features",
		howItWorks: "How it works",
		faq: "FAQ",
		openApp: "Open app",
		language: "Language",
	},
	pt: {
		features: "Funcionalidades",
		howItWorks: "Como funciona",
		faq: "Perguntas",
		openApp: "Abrir app",
		language: "Idioma",
	},
};

const locales: Locale[] = ["en", "pt"];

export function Header() {
	const { locale, setLocale } = useLocale();
	const t = messages[locale];
	const links = [
		{ href: "#features", label: t.features },
		{ href: "#how-it-works", label: t.howItWorks },
		{ href: "#faq", label: t.faq },
	];

	return (
		<header className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur">
			<div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4">
				<a href="#top" className="text-lg font-semibold">
					CleverPantry
				</a>
				<nav className="hidden items-center gap-6 text-sm md:flex">
					{links.map((link) => (
						<a
							key={link.href}
							href={link.href}
							className="text-muted-foreground hover:text-foreground"
						>
							{link.label}
						</a>
					))}
				</nav>
				<div className="flex items-center gap-2">
					<fieldset aria-label={t.language} className="flex gap-1">
						{locales.map((option) => (
							<Button
								key={option}
								variant="ghost"
								size="sm"
								aria-pressed={locale === option}
								className={cn(locale === option && "bg-muted font-bold")}
								onClick={() => setLocale(option)}
							>
								{option.toUpperCase()}
							</Button>
						))}
					</fieldset>
					<Button render={<a href={APP_URL} />} size="sm">
						{t.openApp}
					</Button>
				</div>
			</div>
		</header>
	);
}
