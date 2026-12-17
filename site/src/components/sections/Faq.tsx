"use client";

import { useOpenContact } from "@/components/contact/ContactProvider";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/sections/SectionHeading";
import {
	Accordion,
	AccordionContent,
	AccordionItem,
	AccordionTrigger,
} from "@/components/ui/accordion";
import { type Messages, useLocale } from "@/i18n/locale";

type Entry = { question: string; answer: string };

const messages: Messages<{
	eyebrow: string;
	lead: string;
	accent: string;
	help: string;
	hello: string;
	entries: Entry[];
}> = {
	en: {
		eyebrow: "A few things you might be wondering",
		lead: "Fresh questions.",
		accent: "Simple answers.",
		help: "Need a hand?",
		hello: "Say hello",
		entries: [
			{
				question: "What is CleverPantry?",
				answer:
					"CleverPantry helps you manage shopping lists, track what is in your pantry along with expiry dates, and find recipes.",
			},
			{
				question: "How much does it cost?",
				answer: "It is free for now.",
			},
			{
				question: "Where is my data stored?",
				answer:
					"Your data is saved locally in your browser, on your own device. It is not sent to a server.",
			},
			{
				question: "Can I have more than one shopping list?",
				answer:
					"Yes. You can create multiple lists, for example one for the weekly shop and another for a party.",
			},
			{
				question: "Does it have recipes?",
				answer:
					"Yes. CleverPantry includes a recipes section to help you decide what to cook.",
			},
			{
				question: "How do I get started?",
				answer:
					"Open the app and add your first items to a shopping list or to your pantry. No account is needed.",
			},
		],
	},
	pt: {
		eyebrow: "Algumas coisas que pode estar a pensar",
		lead: "Perguntas frescas.",
		accent: "Respostas simples.",
		help: "Precisa de ajuda?",
		hello: "Diga olá",
		entries: [
			{
				question: "O que é o CleverPantry?",
				answer:
					"O CleverPantry ajuda-o a gerir listas de compras, acompanhar o que tem na despensa com as datas de validade e encontrar receitas.",
			},
			{
				question: "Quanto custa?",
				answer: "É grátis por agora.",
			},
			{
				question: "Onde ficam os meus dados?",
				answer:
					"Os seus dados ficam guardados localmente no navegador, no seu dispositivo. Não são enviados para um servidor.",
			},
			{
				question: "Posso ter mais de uma lista de compras?",
				answer:
					"Sim. Pode criar várias listas, por exemplo uma para as compras da semana e outra para uma festa.",
			},
			{
				question: "Tem receitas?",
				answer:
					"Sim. O CleverPantry inclui uma secção de receitas para ajudar a decidir o que cozinhar.",
			},
			{
				question: "Como começo?",
				answer:
					"Abra a app e adicione os primeiros itens a uma lista de compras ou à despensa. Não precisa de conta.",
			},
		],
	},
};

export function Faq() {
	const { locale } = useLocale();
	const openContact = useOpenContact();
	const { eyebrow, lead, accent, help, hello, entries } = messages[locale];

	return (
		<section id="faq" className="py-24">
			<div className="page-container grid gap-16 lg:grid-cols-[1fr_1.4fr]">
				<Reveal x={-24} y={0}>
					<SectionHeading eyebrow={eyebrow} lead={lead} accent={accent} />
					<p className="mt-8 text-muted-foreground">
						{help}{" "}
						<button
							type="button"
							onClick={openContact}
							className="font-medium text-forest underline underline-offset-4"
						>
							{hello}
						</button>
					</p>
				</Reveal>
				<Accordion className="gap-3">
					{entries.map(({ question, answer }, index) => (
						<Reveal key={question} delay={index * 0.08}>
							<AccordionItem
								value={question}
								className="rounded-2xl border bg-card px-6 shadow-sm"
							>
								<AccordionTrigger className="py-5 text-base hover:no-underline">
									{question}
								</AccordionTrigger>
								<AccordionContent className="pb-5 text-muted-foreground">
									{answer}
								</AccordionContent>
							</AccordionItem>
						</Reveal>
					))}
				</Accordion>
			</div>
		</section>
	);
}
