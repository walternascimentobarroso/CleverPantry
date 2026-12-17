"use client";

import { buttonVariants } from "@/components/ui/button";
import { type Messages, useLocale } from "@/i18n/locale";
import { APP_URL } from "@/lib/links";

const messages: Messages<{
	title: string;
	subtitle: string;
	primary: string;
	secondary: string;
}> = {
	en: {
		title: "Good food. Less waste. More possibility.",
		subtitle:
			"Plan your shopping, track what is in your pantry and cook with what you already have.",
		primary: "Get started",
		secondary: "See how it works",
	},
	pt: {
		title: "Boa comida. Menos desperdício. Mais possibilidades.",
		subtitle:
			"Planeje suas compras, acompanhe sua despensa e cozinhe com o que você já tem.",
		primary: "Começar agora",
		secondary: "Veja como funciona",
	},
};

export function Hero() {
	const { locale } = useLocale();
	const text = messages[locale];

	return (
		<section
			id="hero"
			className="mx-auto flex max-w-3xl flex-col items-center gap-6 px-4 py-20 text-center sm:py-28"
		>
			<h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
				{text.title}
			</h1>
			<p className="text-lg text-muted-foreground">{text.subtitle}</p>
			<div className="flex flex-col gap-3 sm:flex-row">
				<a href={APP_URL} className={buttonVariants({ size: "lg" })}>
					{text.primary}
				</a>
				<a
					href="#demo"
					className={buttonVariants({ size: "lg", variant: "outline" })}
				>
					{text.secondary}
				</a>
			</div>
		</section>
	);
}
