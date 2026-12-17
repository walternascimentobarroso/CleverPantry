"use client";

import { ArrowRight, Leaf } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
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
		<header className="sticky top-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur">
			<div className="page-container flex h-20 items-center justify-between gap-4">
				<a
					href="#top"
					className="flex items-center gap-2 text-lg font-semibold"
				>
					<span className="flex size-7 items-center justify-center rounded-full bg-lime text-foreground">
						<Leaf className="size-4" />
					</span>
					CleverPantry
				</a>
				<nav className="hidden items-center gap-8 text-sm text-foreground md:flex">
					{links.map((link) => (
						<a
							key={link.href}
							href={link.href}
							className="transition-opacity hover:opacity-70"
						>
							{link.label}
						</a>
					))}
				</nav>
				<div className="flex items-center gap-2 sm:gap-3">
					<fieldset aria-label={t.language} className="flex gap-0.5">
						{locales.map((option) => (
							<Button
								key={option}
								variant="ghost"
								size="sm"
								aria-pressed={locale === option}
								className={cn(
									"rounded-full text-xs",
									locale === option ? "bg-muted font-bold" : "opacity-60",
								)}
								onClick={() => setLocale(option)}
							>
								{option.toUpperCase()}
							</Button>
						))}
					</fieldset>
					<a
						href={APP_URL}
						className={cn(buttonVariants({ size: "pill" }), "px-4 sm:px-6")}
					>
						{t.openApp}
						<ArrowRight className="hidden size-4 sm:block" />
					</a>
				</div>
			</div>
		</header>
	);
}
