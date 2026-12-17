"use client";

import { Leaf } from "lucide-react";
import { motion } from "motion/react";
import { Reveal } from "@/components/motion/Reveal";
import { type Messages, useLocale } from "@/i18n/locale";

const messages: Messages<{
	eyebrow: string;
	lines: [string, string, string];
	quote: string;
	note: string;
}> = {
	en: {
		eyebrow: "Your kind of organised",
		lines: [
			"For the big shop.",
			"The weekly plan.",
			"The beautifully busy life.",
		],
		quote:
			"You don't need a perfect pantry. Just a little help remembering what's inside.",
		note: "Made for households.",
	},
	pt: {
		eyebrow: "A tua forma de te organizares",
		lines: [
			"Para as compras grandes.",
			"Para o plano da semana.",
			"Para a vida lindamente ocupada.",
		],
		quote:
			"Não precisas de uma despensa perfeita. Só de uma ajuda para te lembrares do que lá está.",
		note: "Feito para famílias.",
	},
};

export function Statement() {
	const { locale } = useLocale();
	const text = messages[locale];

	return (
		<section className="page-container py-12">
			<Reveal
				y={40}
				className="grid gap-10 rounded-[2.5rem] bg-primary p-10 text-primary-foreground lg:grid-cols-2 lg:p-16"
			>
				<div>
					<p className="text-xs font-medium uppercase tracking-widest text-lime">
						{text.eyebrow}
					</p>
					<h2 className="mt-4 text-4xl font-semibold tracking-tight lg:text-5xl">
						{text.lines.map((line, index) => (
							<motion.span
								key={line}
								className={index === 2 ? "block text-lime" : "block"}
								initial={{ opacity: 0, y: 20 }}
								whileInView={{ opacity: 1, y: 0 }}
								viewport={{ once: true }}
								transition={{ duration: 0.6, delay: 0.2 + index * 0.12 }}
							>
								{line}
							</motion.span>
						))}
					</h2>
				</div>
				<Reveal delay={0.3} className="flex flex-col justify-center gap-6">
					<motion.div
						initial={{ rotate: -20 }}
						whileInView={{ rotate: 0 }}
						viewport={{ once: true }}
						transition={{ duration: 0.8, delay: 0.5 }}
						className="w-fit"
					>
						<Leaf className="size-8 text-lime" aria-hidden />
					</motion.div>
					<p className="text-xl">{text.quote}</p>
					<p className="text-sm opacity-70">{text.note}</p>
				</Reveal>
			</Reveal>
		</section>
	);
}
