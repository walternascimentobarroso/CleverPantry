"use client";

import { CalendarClock, ChefHat, ShoppingCart } from "lucide-react";
import { type Messages, useLocale } from "@/i18n/locale";

type Copy = {
	title: string;
	items: { title: string; text: string }[];
};

const messages: Messages<Copy> = {
	en: {
		title: "Everything your kitchen needs",
		items: [
			{
				title: "Multiple shopping lists",
				text: "Create as many lists as you need, add items in seconds and check them off while you shop.",
			},
			{
				title: "Expiry dates and % used",
				text: "Track what is in your pantry, when it expires and how much of each item you have already used.",
			},
			{
				title: "Recipes",
				text: "Keep your recipes at hand and cook with what you already have at home.",
			},
		],
	},
	pt: {
		title: "Tudo o que a sua cozinha precisa",
		items: [
			{
				title: "Várias listas de compras",
				text: "Crie as listas que precisar, adicione itens em segundos e marque-os enquanto compra.",
			},
			{
				title: "Validade e % usada",
				text: "Acompanhe o que há na despensa, quando expira e quanto de cada item já foi usado.",
			},
			{
				title: "Receitas",
				text: "Tenha as suas receitas à mão e cozinhe com o que já tem em casa.",
			},
		],
	},
};

const icons = [ShoppingCart, CalendarClock, ChefHat];

export function Features() {
	const { locale } = useLocale();
	const { title, items } = messages[locale];

	return (
		<section id="features" className="mx-auto max-w-5xl px-6 py-20">
			<h2 className="mb-14 text-center text-3xl font-bold">{title}</h2>
			<div className="flex flex-col gap-16">
				{items.map((item, index) => {
					const Icon = icons[index];
					return (
						<div
							key={item.title}
							className={`flex flex-col items-center gap-8 md:flex-row ${index % 2 ? "md:flex-row-reverse" : ""}`}
						>
							<div className="flex size-40 shrink-0 items-center justify-center rounded-3xl bg-primary/10 text-primary">
								<Icon className="size-16" />
							</div>
							<div className="text-center md:text-left">
								<h3 className="mb-3 text-2xl font-semibold">{item.title}</h3>
								<p className="text-muted-foreground">{item.text}</p>
							</div>
						</div>
					);
				})}
			</div>
		</section>
	);
}
