"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { CountUp } from "@/components/motion/CountUp";
import { Button } from "@/components/ui/button";
import { type Locale, type Messages, useLocale } from "@/i18n/locale";
import { cn } from "@/lib/utils";

type Place = "fridge" | "pantry" | "freezer";
type Item = { name: string; quantity: string; daysLeft: number; used: number };

const places: Place[] = ["fridge", "pantry", "freezer"];

const initialItems: Record<Place, Item[]> = {
	fridge: [
		{ name: "Spinach", quantity: "200 g", daysLeft: 0, used: 10 },
		{ name: "Milk", quantity: "1 L", daysLeft: 2, used: 60 },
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

const emojis: Record<string, string> = {
	Spinach: "🥬",
	Milk: "🥛",
	Eggs: "🥚",
	Yogurt: "🍶",
	Rice: "🍚",
	Pasta: "🍝",
	"Olive oil": "🫒",
	Peas: "🫛",
	Chicken: "🍗",
	"Ice cream": "🍨",
	Butter: "🧈",
	Tomatoes: "🍅",
	Cheese: "🧀",
	Bread: "🍞",
};

type Text = {
	title: string;
	live: string;
	inHome: string;
	useFirst: string;
	today: string;
	nudge: string;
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
		live: "LIVE DEMO",
		inHome: "In your kitchen",
		useFirst: "Use first",
		today: "Use today",
		nudge: "Your spinach is up next",
		disclaimer: "Interactive preview · sample groceries. Nothing is saved.",
		places: { fridge: "Fridge", pantry: "Pantry", freezer: "Freezer" },
		add: "Add a sample item",
		days: (n) => `${n} days left`,
		used: "used",
		itemNames: {},
	},
	pt: {
		title: "A minha cozinha",
		live: "DEMO AO VIVO",
		inHome: "Em casa",
		useFirst: "Usar primeiro",
		today: "Usar hoje",
		nudge: "Os seus espinafres são os próximos",
		disclaimer:
			"Pré-visualização interativa · compras de exemplo. Nada é guardado.",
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

const badgeTone = (daysLeft: number) => {
	if (daysLeft <= 0) return "bg-red-400/20 text-red-200";
	if (daysLeft <= 2) return "bg-amber-400/20 text-amber-200";
	return "bg-white/10 text-primary-foreground/70";
};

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

	const allItems = places.flatMap((key) => items[key]);
	const useFirstCount = allItems.filter((item) => item.daysLeft <= 2).length;
	const expiryLabel = (daysLeft: number) =>
		daysLeft <= 0 ? text.today : text.days(daysLeft);

	return (
		<div className="relative mx-auto w-full max-w-md lg:-rotate-2">
			<div className="space-y-4 rounded-3xl bg-primary p-5 text-primary-foreground shadow-2xl">
				<div className="flex items-center justify-between">
					<h3 className="text-lg font-semibold">{text.title}</h3>
					<span className="rounded-full bg-lime px-2.5 py-1 text-[10px] font-bold tracking-wider text-primary">
						{text.live}
					</span>
				</div>
				<div className="grid grid-cols-2 gap-3">
					<div className="rounded-2xl bg-white/10 p-3">
						<p className="text-2xl font-bold">
							<CountUp value={allItems.length} />
						</p>
						<p className="text-xs text-primary-foreground/70">{text.inHome}</p>
					</div>
					<div className="rounded-2xl bg-white/10 p-3">
						<p className="text-2xl font-bold text-lime">
							<CountUp value={useFirstCount} />
						</p>
						<p className="text-xs text-primary-foreground/70">
							{text.useFirst}
						</p>
					</div>
				</div>
				<div className="flex gap-2">
					{places.map((key) => (
						<button
							key={key}
							type="button"
							aria-pressed={key === place}
							onClick={() => setPlace(key)}
							className={cn(
								"relative rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors",
								key === place
									? "text-primary"
									: "bg-white/10 text-primary-foreground/80 hover:bg-white/20",
							)}
						>
							{key === place && (
								<motion.span
									layoutId="place-pill"
									className="absolute inset-0 rounded-full bg-lime"
								/>
							)}
							<span className="relative">{text.places[key]}</span>
						</button>
					))}
				</div>
				<ul className="space-y-2">
					<AnimatePresence initial={false} mode="popLayout">
						{items[place].map((item, index) => (
							<motion.li
								layout
								initial={{ opacity: 0, scale: 0.9 }}
								animate={{ opacity: 1, scale: 1 }}
								exit={{ opacity: 0, scale: 0.9 }}
								// biome-ignore lint/suspicious/noArrayIndexKey: sample items may repeat names
								key={`${place}-${item.name}-${index}`}
								className="space-y-2 rounded-2xl bg-white/10 p-3"
							>
								<div className="flex items-center gap-3">
									<span className="text-2xl" aria-hidden="true">
										{emojis[item.name] ?? "🛒"}
									</span>
									<div className="min-w-0 flex-1">
										<p className="truncate font-medium">
											{displayName(item.name)}
										</p>
										<p className="text-xs text-primary-foreground/70">
											{item.quantity}
										</p>
									</div>
									<span
										className={cn(
											"rounded-full px-2.5 py-1 text-xs font-medium",
											badgeTone(item.daysLeft),
										)}
									>
										{expiryLabel(item.daysLeft)}
									</span>
								</div>
								<div
									role="progressbar"
									aria-label={`${item.used}% ${text.used}`}
									aria-valuemin={0}
									aria-valuemax={100}
									aria-valuenow={item.used}
									className="h-1.5 overflow-hidden rounded-full bg-white/10"
								>
									<motion.div
										className="h-full bg-lime"
										initial={{ width: 0 }}
										whileInView={{ width: `${item.used}%` }}
										viewport={{ once: true }}
										transition={{ duration: 0.8, ease: "easeOut" }}
									/>
								</div>
							</motion.li>
						))}
					</AnimatePresence>
				</ul>
				<motion.div whileTap={{ scale: 0.97 }}>
					<Button
						onClick={addItem}
						className="w-full bg-lime text-primary hover:bg-lime/90"
					>
						{text.add}
					</Button>
				</motion.div>
				<p className="text-center text-xs text-primary-foreground/60">
					{text.disclaimer}
				</p>
			</div>
			<motion.div
				animate={{ y: [0, -6, 0] }}
				transition={{
					duration: 4,
					repeat: Number.POSITIVE_INFINITY,
					ease: "easeInOut",
				}}
				className="absolute -left-4 -top-4 hidden rounded-2xl bg-background px-4 py-2 text-sm font-medium text-foreground shadow-lg sm:block lg:-left-10"
			>
				🥬 {text.nudge}
			</motion.div>
		</div>
	);
}
