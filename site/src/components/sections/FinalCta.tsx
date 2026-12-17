"use client";

import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { Reveal } from "@/components/motion/Reveal";
import { buttonVariants } from "@/components/ui/button";
import { type Messages, useLocale } from "@/i18n/locale";
import { APP_URL } from "@/lib/links";

const messages: Messages<{ title: string; subtitle: string; cta: string }> = {
	en: {
		title: "Ready to waste less and cook more?",
		subtitle: "Start organising your pantry in minutes.",
		cta: "Get started",
	},
	pt: {
		title: "Pronto para desperdiçar menos e cozinhar mais?",
		subtitle: "Começa a organizar a tua despensa em minutos.",
		cta: "Começar agora",
	},
};

export function FinalCta() {
	const { locale } = useLocale();
	const text = messages[locale];

	return (
		<section id="start" className="page-container py-24">
			<Reveal>
				<motion.div
					initial={{ scale: 0.96 }}
					whileInView={{ scale: 1 }}
					viewport={{ once: true }}
					transition={{ duration: 0.6, ease: "easeOut" }}
					className="flex flex-col items-center gap-6 rounded-[2.5rem] bg-mint/50 px-6 py-20 text-center"
				>
					<h2 className="max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
						{text.title}
					</h2>
					<p className="text-lg text-muted-foreground">{text.subtitle}</p>
					<motion.span whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
						<a href={APP_URL} className={buttonVariants({ size: "pill" })}>
							{text.cta}
							<ArrowRight />
						</a>
					</motion.span>
				</motion.div>
			</Reveal>
		</section>
	);
}
