"use client";

import { useOpenContact } from "@/components/contact/ContactProvider";
import { Reveal } from "@/components/motion/Reveal";
import { type Messages, useLocale } from "@/i18n/locale";

const messages: Messages<{
	line1: string;
	line2: string;
	rights: string;
	contact: string;
	privacy: string;
	terms: string;
}> = {
	en: {
		line1: "A little less waste.",
		line2: "A little more possibility.",
		rights: "All rights reserved.",
		contact: "Contact",
		privacy: "Privacy",
		terms: "Terms of Use",
	},
	pt: {
		line1: "Um pouco menos de desperdício.",
		line2: "Um pouco mais de possibilidades.",
		rights: "Todos os direitos reservados.",
		contact: "Contacto",
		privacy: "Privacidade",
		terms: "Termos de Uso",
	},
};

export function Footer() {
	const { locale } = useLocale();
	const t = messages[locale];
	const openContact = useOpenContact();

	return (
		<footer className="py-16">
			<Reveal className="page-container">
				<div className="flex flex-col justify-between gap-8 sm:flex-row sm:items-end">
					<p className="text-3xl font-semibold tracking-tight sm:text-4xl">
						{t.line1}
						<br />
						<span className="text-muted-foreground">{t.line2}</span>
					</p>
					<nav className="flex gap-6 text-sm">
						<a
							href="/privacy"
							className="text-muted-foreground hover:text-forest"
						>
							{t.privacy}
						</a>
						<a
							href="/terms"
							className="text-muted-foreground hover:text-forest"
						>
							{t.terms}
						</a>
						<button
							type="button"
							onClick={openContact}
							className="text-muted-foreground hover:text-forest"
						>
							{t.contact}
						</button>
					</nav>
				</div>
				<hr className="my-10 border-border" />
				<p className="text-sm text-muted-foreground">
					© 2026 CleverPantry. {t.rights}
				</p>
			</Reveal>
		</footer>
	);
}
