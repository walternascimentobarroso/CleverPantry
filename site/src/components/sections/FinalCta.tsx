"use client";

import { buttonVariants } from "@/components/ui/button";
import { type Messages, useLocale } from "@/i18n/locale";
import { APP_URL } from "@/lib/links";

const messages: Messages<{ title: string; cta: string }> = {
	en: { title: "Ready to waste less and cook more?", cta: "Get started" },
	pt: {
		title: "Pronto para desperdiçar menos e cozinhar mais?",
		cta: "Começar agora",
	},
};

export function FinalCta() {
	const { locale } = useLocale();
	const text = messages[locale];

	return (
		<section
			id="start"
			className="mx-auto flex max-w-3xl flex-col items-center gap-6 px-4 py-20 text-center"
		>
			<h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
				{text.title}
			</h2>
			<a href={APP_URL} className={buttonVariants({ size: "lg" })}>
				{text.cta}
			</a>
		</section>
	);
}
