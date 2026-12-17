"use client";

import { ArrowRight, Bell, ChefHat, ScanLine } from "lucide-react";
import { motion } from "motion/react";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { type Messages, useLocale } from "@/i18n/locale";
import { APP_URL } from "@/lib/links";

type Copy = {
	eyebrow: string;
	lead: string;
	accent: string;
	intro: string;
	cta: string;
	steps: { title: string; text: string }[];
};

const icons = [ScanLine, Bell, ChefHat];

const messages: Messages<Copy> = {
	en: {
		eyebrow: "A small change to your routine",
		lead: "Add. Track.",
		accent: "Cook with what you have.",
		intro:
			"Three simple steps turn your pantry into a calm, waste-free kitchen.",
		cta: "Let's get you started",
		steps: [
			{
				title: "Add your items",
				text: "Fill your shopping lists and stock your pantry with expiry dates.",
			},
			{
				title: "Keep track",
				text: "See what is expiring soon and how much of each item is left.",
			},
			{
				title: "Cook and save",
				text: "Pick a recipe, use what you have and waste less food.",
			},
		],
	},
	pt: {
		eyebrow: "Uma pequena mudança na sua rotina",
		lead: "Adicione. Acompanhe.",
		accent: "Cozinhe com o que tem.",
		intro:
			"Três passos simples transformam a sua despensa numa cozinha tranquila e sem desperdício.",
		cta: "Vamos começar",
		steps: [
			{
				title: "Adicione os itens",
				text: "Preencha as listas de compras e abasteça a despensa com datas de validade.",
			},
			{
				title: "Acompanhe",
				text: "Veja o que expira em breve e quanto resta de cada item.",
			},
			{
				title: "Cozinhe e poupe",
				text: "Escolha uma receita, use o que tem e desperdice menos comida.",
			},
		],
	},
};

export function HowItWorks() {
	const { locale } = useLocale();
	const { eyebrow, lead, accent, intro, cta, steps } = messages[locale];

	return (
		<section id="how-it-works" className="bg-mint/40 py-24">
			<div className="page-container grid gap-16 lg:grid-cols-2">
				<Reveal x={-24} y={0} className="flex flex-col items-start gap-6">
					<SectionHeading eyebrow={eyebrow} lead={lead} accent={accent} />
					<p className="max-w-md text-muted-foreground">{intro}</p>
					<a
						href={APP_URL}
						className="inline-flex items-center gap-2 font-medium text-forest"
					>
						{cta}
						<ArrowRight className="size-4" />
					</a>
				</Reveal>
				<ol>
					{steps.map((step, index) => {
						const Icon = icons[index];
						return (
							<li key={step.title} className="relative py-8 first:pt-0">
								<Reveal
									delay={index * 0.12}
									className="flex items-center gap-6"
								>
									<motion.span
										initial={{ scale: 0.6 }}
										whileInView={{ scale: 1 }}
										viewport={{ once: true }}
										transition={{ duration: 0.4, delay: index * 0.12 + 0.2 }}
										className="flex size-10 shrink-0 items-center justify-center rounded-full border text-sm font-medium"
									>
										{String(index + 1).padStart(2, "0")}
									</motion.span>
									<div className="flex-1">
										<h3 className="text-xl font-medium">{step.title}</h3>
										<p className="mt-1 text-muted-foreground">{step.text}</p>
									</div>
									<Icon className="size-6 shrink-0 text-forest" />
								</Reveal>
								<motion.div
									aria-hidden
									initial={{ scaleX: 0 }}
									whileInView={{ scaleX: 1 }}
									viewport={{ once: true }}
									transition={{ duration: 0.8, delay: index * 0.12 + 0.3 }}
									className="absolute inset-x-0 bottom-0 h-px origin-left bg-border"
								/>
							</li>
						);
					})}
				</ol>
			</div>
		</section>
	);
}
