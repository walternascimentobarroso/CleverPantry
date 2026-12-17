"use client";

import { ArrowRight, ChevronDown, Leaf } from "lucide-react";
import { useMotionValueEvent, useScroll } from "motion/react";
import { useState } from "react";
import { ThemeMenu } from "@/components/ThemeMenu";
import { buttonVariants } from "@/components/ui/button";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuRadioGroup,
	DropdownMenuRadioItem,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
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

const languages: Record<Locale, { flag: string; label: string }> = {
	en: { flag: "🇬🇧", label: "English" },
	pt: { flag: "🇧🇷", label: "Português" },
};

const locales = Object.keys(languages) as Locale[];

export function Header() {
	const { locale, setLocale } = useLocale();
	const t = messages[locale];
	const [scrolled, setScrolled] = useState(false);
	const { scrollY } = useScroll();
	useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 20));
	const links = [
		{ href: "#features", label: t.features },
		{ href: "#how-it-works", label: t.howItWorks },
		{ href: "#faq", label: t.faq },
	];

	return (
		<header
			className={cn(
				"sticky top-0 z-50 border-b border-border/50 backdrop-blur transition-[background-color,box-shadow] duration-300",
				scrolled ? "bg-background/95 shadow-md" : "bg-background/80",
			)}
		>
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
					<DropdownMenu>
						<DropdownMenuTrigger
							aria-label={t.language}
							className={cn(buttonVariants({ variant: "ghost" }), "gap-1.5")}
						>
							<span aria-hidden="true">{languages[locale].flag}</span>
							<ChevronDown className="size-3.5 opacity-60" aria-hidden="true" />
						</DropdownMenuTrigger>
						<DropdownMenuContent align="end">
							<DropdownMenuRadioGroup
								value={locale}
								onValueChange={(value) => setLocale(value as Locale)}
							>
								{locales.map((option) => (
									<DropdownMenuRadioItem
										key={option}
										value={option}
										closeOnClick
									>
										<span aria-hidden="true">{languages[option].flag}</span>
										{languages[option].label}
									</DropdownMenuRadioItem>
								))}
							</DropdownMenuRadioGroup>
						</DropdownMenuContent>
					</DropdownMenu>
					<ThemeMenu />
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
