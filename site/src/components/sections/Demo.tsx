"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { type Locale, type Messages, useLocale } from "@/i18n/locale";

type Place = "fridge" | "pantry" | "freezer";
type Item = { name: string; quantity: string; daysLeft: number; used: number };

const places: Place[] = ["fridge", "pantry", "freezer"];

const initialItems: Record<Place, Item[]> = {
	fridge: [
		{ name: "Milk", quantity: "1 L", daysLeft: 3, used: 60 },
		{ name: "Eggs", quantity: "6 un", daysLeft: 12, used: 25 },
		{ name: "Yogurt", quantity: "4 un", daysLeft: 6, used: 50 },
	],
	pantry: [
		{ name: "Rice", quantity: "2 kg", daysLeft: 180, used: 30 },
		{ name: "Pasta", quantity: "500 g", daysLeft: 240, used: 70 },
		{ name: "Olive oil", quantity: "750 ml", daysLeft: 300, used: 20 },
	],
	freezer: [
		{ name: "Peas", quantity: "400 g", daysLeft: 90, used: 40 },
		{ name: "Chicken", quantity: "1 kg", daysLeft: 60, used: 0 },
		{ name: "Ice cream", quantity: "1 L", daysLeft: 120, used: 80 },
	],
};

const sampleNames: Record<Locale, string[]> = {
	en: ["Butter", "Tomatoes", "Cheese", "Bread"],
	pt: ["Manteiga", "Tomates", "Queijo", "Pão"],
};

type Text = {
	title: string;
	disclaimer: string;
	places: Record<Place, string>;
	add: string;
	days: (n: number) => string;
	used: string;
	itemNames: Record<string, string>;
};

const messages: Messages<Text> = {
	en: {
		title: "My kitchen",
		disclaimer: "Sample data only. Nothing is saved.",
		places: { fridge: "Fridge", pantry: "Pantry", freezer: "Freezer" },
		add: "Add a sample item",
		days: (n) => `${n} days left`,
		used: "used",
		itemNames: {},
	},
	pt: {
		title: "A minha cozinha",
		disclaimer: "Apenas dados de exemplo. Nada é guardado.",
		places: {
			fridge: "Frigorífico",
			pantry: "Despensa",
			freezer: "Congelador",
		},
		add: "Adicionar item de exemplo",
		days: (n) => `${n} dias restantes`,
		used: "usado",
		itemNames: {
			Milk: "Leite",
			Eggs: "Ovos",
			Yogurt: "Iogurte",
			Rice: "Arroz",
			Pasta: "Massa",
			"Olive oil": "Azeite",
			Peas: "Ervilhas",
			Chicken: "Frango",
			"Ice cream": "Gelado",
		},
	},
};

export function nextSampleItem(count: number): Item {
	return {
		name: sampleNames.en[count % sampleNames.en.length],
		quantity: "1 un",
		daysLeft: 5 + (count % 4) * 3,
		used: (count * 15) % 100,
	};
}

export function Demo() {
	const { locale } = useLocale();
	const text = messages[locale];
	const [place, setPlace] = useState<Place>("fridge");
	const [items, setItems] = useState(initialItems);

	const addItem = () =>
		setItems((current) => ({
			...current,
			[place]: [...current[place], nextSampleItem(current[place].length)],
		}));

	const displayName = (name: string) => {
		const index = sampleNames.en.indexOf(name);
		return index >= 0
			? sampleNames[locale][index]
			: (text.itemNames[name] ?? name);
	};

	return (
		<section id="demo" className="mx-auto max-w-2xl px-4 py-16">
			<Card>
				<CardHeader>
					<CardTitle>{text.title}</CardTitle>
					<p className="text-sm text-muted-foreground">{text.disclaimer}</p>
				</CardHeader>
				<CardContent className="space-y-4">
					<div className="flex gap-2">
						{places.map((key) => (
							<Button
								key={key}
								size="sm"
								variant={key === place ? "default" : "outline"}
								aria-pressed={key === place}
								onClick={() => setPlace(key)}
							>
								{text.places[key]}
							</Button>
						))}
					</div>
					<ul className="space-y-3">
						{items[place].map((item, index) => (
							<li
								// biome-ignore lint/suspicious/noArrayIndexKey: sample items may repeat names
								key={`${item.name}-${index}`}
								className="space-y-2 rounded-2xl bg-muted/50 p-3"
							>
								<div className="flex justify-between gap-2">
									<span className="font-medium">
										{displayName(item.name)}{" "}
										<span className="font-normal text-muted-foreground">
											{item.quantity}
										</span>
									</span>
									<span className="text-sm text-muted-foreground">
										{text.days(item.daysLeft)}
									</span>
								</div>
								<div
									role="progressbar"
									aria-label={`${item.used}% ${text.used}`}
									aria-valuemin={0}
									aria-valuemax={100}
									aria-valuenow={item.used}
									className="h-2 overflow-hidden rounded-full bg-card"
								>
									<div
										className="h-full bg-primary transition-all"
										style={{ width: `${item.used}%` }}
									/>
								</div>
							</li>
						))}
					</ul>
					<Button onClick={addItem}>{text.add}</Button>
				</CardContent>
			</Card>
		</section>
	);
}
