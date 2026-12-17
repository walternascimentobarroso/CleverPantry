"use client";

import { Card, CardContent } from "@/components/ui/card";
import { type Messages, useLocale } from "@/i18n/locale";

type Copy = {
	title: string;
	steps: { title: string; text: string }[];
};

const messages: Messages<Copy> = {
	en: {
		title: "How it works",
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
		title: "Como funciona",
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
	const { title, steps } = messages[locale];

	return (
		<section id="how-it-works" className="bg-muted/40 px-6 py-20">
			<div className="mx-auto max-w-5xl">
				<h2 className="mb-14 text-center text-3xl font-bold">{title}</h2>
				<div className="grid gap-6 md:grid-cols-3">
					{steps.map((step, index) => (
						<Card key={step.title}>
							<CardContent className="flex flex-col gap-3">
								<span className="flex size-10 items-center justify-center rounded-full bg-primary text-lg font-bold text-primary-foreground">
									{index + 1}
								</span>
								<h3 className="text-xl font-semibold">{step.title}</h3>
								<p className="text-muted-foreground">{step.text}</p>
							</CardContent>
						</Card>
					))}
				</div>
			</div>
		</section>
	);
}
