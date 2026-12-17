"use client";

import { type Messages, useLocale } from "@/i18n/locale";

const messages: Messages<{ rights: string; contact: string }> = {
	en: { rights: "All rights reserved.", contact: "Contact" },
	pt: { rights: "Todos os direitos reservados.", contact: "Contacto" },
};

export function Footer() {
	const { locale } = useLocale();
	const t = messages[locale];

	return (
		<footer className="border-t py-8">
			<div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 text-sm text-muted-foreground sm:flex-row">
				<p>
					© {new Date().getFullYear()} CleverPantry. {t.rights}
				</p>
				<a
					href="mailto:hello@cleverpantry.app"
					className="hover:text-foreground"
				>
					{t.contact}
				</a>
			</div>
		</footer>
	);
}
