"use client";

import { ArrowRight, Check, Leaf } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { type Messages, useLocale } from "@/i18n/locale";
import { APP_URL } from "@/lib/links";
import { Demo } from "./Demo";

const messages: Messages<{
	eyebrow: string;
	lines: [string, string, string];
	subtitle: string;
	primary: string;
	secondary: string;
	badges: string;
}> = {
	en: {
		eyebrow: "Your kitchen, organized",
		lines: [
			"Know what you have.",
			"Use it in time.",
			"Shop only what you need.",
		],
		subtitle:
			"Plan your shopping, track what is in your pantry and cook with what you already have.",
		primary: "Get started",
		secondary: "See how it works",
		badges: "Free · Runs in your browser",
	},
	pt: {
		eyebrow: "A sua cozinha, organizada",
		lines: ["Saiba o que tem.", "Use a tempo.", "Compre só o que precisa."],
		subtitle:
			"Planeje suas compras, acompanhe sua despensa e cozinhe com o que você já tem.",
		primary: "Começar agora",
		secondary: "Veja como funciona",
		badges: "Grátis · Funciona no navegador",
	},
};

export function Hero() {
	const { locale } = useLocale();
	const text = messages[locale];

	return (
		<section id="hero" className="py-12 sm:py-20">
			<div className="page-container grid items-center gap-12 lg:grid-cols-2">
				<div className="space-y-6">
					<p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-forest">
						<Leaf className="size-4" aria-hidden="true" />
						{text.eyebrow}
					</p>
					<h1 className="text-5xl font-bold leading-[1.02] tracking-tight lg:text-6xl">
						{text.lines[0]}
						<br />
						{text.lines[1]}
						<br />
						<span className="text-forest">{text.lines[2]}</span>
					</h1>
					<p className="max-w-xl text-lg text-muted-foreground">
						{text.subtitle}
					</p>
					<div className="flex flex-col gap-3 sm:flex-row sm:items-center">
						<a href={APP_URL} className={buttonVariants({ size: "pill" })}>
							{text.primary}
							<ArrowRight aria-hidden="true" />
						</a>
						<a
							href="#demo"
							className="px-2 font-medium underline-offset-4 hover:underline"
						>
							{text.secondary}
						</a>
					</div>
					<p className="flex items-center gap-2 text-sm text-muted-foreground">
						<Check className="size-4 text-forest" aria-hidden="true" />
						{text.badges}
					</p>
				</div>
				<div
					id="demo"
					className="rounded-[2.5rem] bg-gradient-to-br from-lime to-mint p-6 sm:p-10"
				>
					<Demo />
				</div>
			</div>
		</section>
	);
}
