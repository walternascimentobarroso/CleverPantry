"use client";

import {
	Accordion,
	AccordionContent,
	AccordionItem,
	AccordionTrigger,
} from "@/components/ui/accordion";
import { type Messages, useLocale } from "@/i18n/locale";

type Entry = { question: string; answer: string };

const messages: Messages<{ title: string; entries: Entry[] }> = {
	en: {
		title: "Frequently asked questions",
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
		title: "Perguntas frequentes",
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
	const { title, entries } = messages[locale];

	return (
		<section id="faq" className="mx-auto w-full max-w-3xl px-6 py-20">
			<h2 className="mb-8 text-center text-3xl font-semibold">{title}</h2>
			<Accordion>
				{entries.map(({ question, answer }) => (
					<AccordionItem key={question} value={question}>
						<AccordionTrigger>{question}</AccordionTrigger>
						<AccordionContent>{answer}</AccordionContent>
					</AccordionItem>
				))}
			</Accordion>
		</section>
	);
}
