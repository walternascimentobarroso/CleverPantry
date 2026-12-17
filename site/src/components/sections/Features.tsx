"use client";

import {
	CalendarClock,
	Check,
	ChefHat,
	type LucideIcon,
	ShoppingCart,
} from "lucide-react";
import { motion } from "motion/react";
import { Parallax } from "@/components/motion/Parallax";
import { Reveal } from "@/components/motion/Reveal";
import { type Messages, useLocale } from "@/i18n/locale";
import { SectionHeading } from "./SectionHeading";

type Copy = {
	eyebrow: string;
	lead: string;
	accent: string;
	intro: string;
	items: { title: [string, string]; text: string; tag: string }[];
	mock: {
		list: string[];
		expiry: string;
		used: string;
		recipe: string;
		recipeMeta: string;
	};
};

const messages: Messages<Copy> = {
	en: {
		eyebrow: "Less kitchen chaos",
		lead: "A place for everything.",
		accent: "A plan for what's next.",
		intro:
			"Lists, expiry dates and recipes in one calm place, so nothing goes to waste and shopping gets easy.",
		items: [
			{
				title: ["Multiple", "shopping lists"],
				text: "Create as many lists as you need, add items in seconds and check them off while you shop.",
				tag: "Shopping lists",
			},
			{
				title: ["Expiry dates", "and % used"],
				text: "Track what is in your pantry, when it expires and how much of each item you have already used.",
				tag: "Pantry",
			},
			{
				title: ["Recipes", "from what you have"],
				text: "Keep your recipes at hand and cook with what you already have at home.",
				tag: "Recipes",
			},
		],
		mock: {
			list: ["Eggs", "Spinach", "Oat milk"],
			expiry: "Milk — 2 days left",
			used: "60% used",
			recipe: "Spinach omelette",
			recipeMeta: "15 min",
		},
	},
	pt: {
		eyebrow: "Menos caos na cozinha",
		lead: "Um lugar para tudo.",
		accent: "Um plano para o que vem.",
		intro:
			"Listas, validades e receitas num só lugar, para nada se desperdiçar e as compras ficarem fáceis.",
		items: [
			{
				title: ["Várias", "listas de compras"],
				text: "Crie as listas que precisar, adicione itens em segundos e marque-os enquanto compra.",
				tag: "Listas de compras",
			},
			{
				title: ["Validade", "e % usada"],
				text: "Acompanhe o que há na despensa, quando expira e quanto de cada item já foi usado.",
				tag: "Despensa",
			},
			{
				title: ["Receitas", "com o que tem"],
				text: "Tenha as suas receitas à mão e cozinhe com o que já tem em casa.",
				tag: "Receitas",
			},
		],
		mock: {
			list: ["Ovos", "Espinafres", "Leite de aveia"],
			expiry: "Leite — 2 dias restantes",
			used: "60% usado",
			recipe: "Omelete de espinafres",
			recipeMeta: "15 min",
		},
	},
};

const icons: LucideIcon[] = [ShoppingCart, CalendarClock, ChefHat];
const colors = ["bg-mint", "bg-peach", "bg-lilac"];
const mockCard = "w-full -rotate-2 rounded-2xl bg-white p-4 text-sm shadow-lg";

function ShoppingMock({ list }: { list: string[] }) {
	return (
		<ul className="space-y-2">
			{list.map((name, index) => (
				<motion.li
					key={name}
					className="flex items-center gap-2"
					initial={{ opacity: 0, x: -8 }}
					whileInView={{ opacity: 1, x: 0 }}
					viewport={{ once: true }}
					transition={{ delay: 0.3 + index * 0.12 }}
				>
					<span
						className={`flex size-4 items-center justify-center rounded border ${index === 0 ? "border-forest bg-forest text-white" : ""}`}
					>
						{index === 0 && <Check className="size-3" />}
					</span>
					<span className={index === 0 ? "line-through opacity-50" : ""}>
						{name}
					</span>
				</motion.li>
			))}
		</ul>
	);
}

function ExpiryMock({ expiry, used }: { expiry: string; used: string }) {
	return (
		<div className="space-y-2">
			<p className="font-medium">{expiry}</p>
			<div className="h-2 rounded-full bg-muted">
				<motion.div
					className="h-full rounded-full bg-forest"
					initial={{ width: 0 }}
					whileInView={{ width: "60%" }}
					viewport={{ once: true }}
					transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
				/>
			</div>
			<p className="text-xs text-muted-foreground">{used}</p>
		</div>
	);
}

function RecipeMock({ name, meta }: { name: string; meta: string }) {
	return (
		<p className="font-medium">
			{name} · <span className="text-muted-foreground">{meta}</span>
		</p>
	);
}

export function Features() {
	const { locale } = useLocale();
	const { eyebrow, lead, accent, intro, items, mock } = messages[locale];
	const mocks = [
		<ShoppingMock key="list" list={mock.list} />,
		<ExpiryMock key="expiry" expiry={mock.expiry} used={mock.used} />,
		<RecipeMock key="recipe" name={mock.recipe} meta={mock.recipeMeta} />,
	];

	return (
		<section id="features" className="py-24">
			<div className="page-container">
				<div className="grid items-end gap-6 lg:grid-cols-2">
					<Reveal>
						<SectionHeading eyebrow={eyebrow} lead={lead} accent={accent} />
					</Reveal>
					<Reveal delay={0.1} className="lg:max-w-md lg:justify-self-end">
						<p className="text-muted-foreground">{intro}</p>
					</Reveal>
				</div>
				<div className="mt-14 grid gap-6 lg:grid-cols-3">
					{items.map((item, index) => {
						const Icon = icons[index];
						return (
							<Reveal key={item.tag} delay={index * 0.12} className="h-full">
								<motion.div
									whileHover={{ y: -4 }}
									transition={{ duration: 0.2 }}
									className={`flex h-full flex-col rounded-3xl border border-black/5 p-8 ${colors[index]}`}
								>
									<div className="flex size-11 items-center justify-center rounded-xl border bg-white">
										<Icon className="size-5" />
									</div>
									<h3 className="mt-6 text-2xl font-medium">
										{item.title[0]}
										<br />
										{item.title[1]}
									</h3>
									<p className="mt-3 text-muted-foreground">{item.text}</p>
									<div className="mt-auto flex flex-col items-center gap-4 pt-10">
										<Parallax distance={12} className="w-full">
											<div className={mockCard}>{mocks[index]}</div>
										</Parallax>
										<span className="text-xs font-medium uppercase tracking-widest text-forest">
											{item.tag}
										</span>
									</div>
								</motion.div>
							</Reveal>
						);
					})}
				</div>
			</div>
		</section>
	);
}
