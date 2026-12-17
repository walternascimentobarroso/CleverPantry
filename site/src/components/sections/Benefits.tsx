"use client";

import { Clock, Leaf, ListChecks, ShoppingBasket } from "lucide-react";
import { type Messages, useLocale } from "@/i18n/locale";

const messages: Messages<string[]> = {
	en: [
		"Know what's at home",
		"Use it in time",
		"Plan every shop",
		"Waste less",
	],
	pt: [
		"Saiba o que tem em casa",
		"Use a tempo",
		"Planeie cada compra",
		"Desperdice menos",
	],
};

const icons = [ShoppingBasket, Clock, ListChecks, Leaf];

export function Benefits() {
	const { locale } = useLocale();
	return (
		<section className="bg-mint/60 py-6">
			<ul className="page-container grid grid-cols-2 gap-4 md:grid-cols-4 md:justify-between">
				{messages[locale].map((text, index) => {
					const Icon = icons[index];
					return (
						<li
							key={text}
							className="flex items-center gap-3 text-sm font-medium text-forest"
						>
							<Icon className="size-5 shrink-0" aria-hidden />
							{text}
						</li>
					);
				})}
			</ul>
		</section>
	);
}
