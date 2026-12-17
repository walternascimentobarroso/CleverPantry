"use client";

import { ArrowRight, Check, Leaf } from "lucide-react";
import { motion } from "motion/react";
import { Parallax } from "@/components/motion/Parallax";
import { buttonVariants } from "@/components/ui/button";
import { type Messages, useLocale } from "@/i18n/locale";
import { APP_URL } from "@/lib/links";

const messages: Messages<{
	eyebrow: string;
	lines: [string, string, string];
	subtitle: string;
	primary: string;
	secondary: string;
	badges: string;
}> = {
	en: {
		eyebrow: "Your kitchen, organized",
		lines: [
			"Know what you have.",
			"Use it in time.",
			"Shop only what you need.",
		],
		subtitle:
			"Plan your shopping, track what is in your pantry and cook with what you already have.",
		primary: "Get started",
		secondary: "See how it works",
		badges: "Free · Runs in your browser",
	},
	pt: {
		eyebrow: "A sua cozinha, organizada",
		lines: ["Saiba o que tem.", "Use a tempo.", "Compre só o que precisa."],
		subtitle:
			"Planeje suas compras, acompanhe sua despensa e cozinhe com o que você já tem.",
		primary: "Começar agora",
		secondary: "Veja como funciona",
		badges: "Grátis · Funciona no navegador",
	},
};

const STEP = 0.08;

function Enter({
	order,
	as: Tag = "div",
	className,
	children,
}: {
	order: number;
	as?: "div" | "p" | "span";
	className?: string;
	children: React.ReactNode;
}) {
	const Component = motion[Tag];
	return (
		<Component
			className={className}
			initial={{ opacity: 0, y: 24 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ duration: 0.6, ease: "easeOut", delay: order * STEP }}
		>
			{children}
		</Component>
	);
}

export function Hero() {
	const { locale } = useLocale();
	const text = messages[locale];

	return (
		<section
			id="hero"
			className="relative isolate overflow-hidden py-24 sm:py-32"
		>
			<Parallax distance={40} className="absolute -inset-y-12 inset-x-0 -z-10">
				<div
					aria-hidden="true"
					className="size-full bg-cover bg-center"
					style={{ backgroundImage: "url(/hero-pantry.webp)" }}
				/>
				<div className="absolute inset-0 bg-gradient-to-b from-background/85 via-background/80 to-background" />
			</Parallax>
			<div className="page-container">
				<div className="space-y-6">
					<Enter
						as="p"
						order={0}
						className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-forest"
					>
						<Leaf className="size-4" aria-hidden="true" />
						{text.eyebrow}
					</Enter>
					<h1 className="text-5xl font-bold leading-[1.02] tracking-tight lg:text-6xl">
						<Enter as="span" order={1} className="block">
							{text.lines[0]}
						</Enter>
						<Enter as="span" order={2} className="block">
							{text.lines[1]}
						</Enter>
						<Enter as="span" order={3} className="block text-forest">
							{text.lines[2]}
						</Enter>
					</h1>
					<Enter
						as="p"
						order={4}
						className="max-w-xl text-lg text-muted-foreground"
					>
						{text.subtitle}
					</Enter>
					<Enter
						order={5}
						className="flex flex-col gap-3 sm:flex-row sm:items-center"
					>
						<a
							href={APP_URL}
							className={`group ${buttonVariants({ size: "pill" })}`}
						>
							{text.primary}
							<ArrowRight
								className="transition-transform group-hover:translate-x-0.5"
								aria-hidden="true"
							/>
						</a>
						<a
							href="#how-it-works"
							className="px-2 font-medium underline-offset-4 hover:underline"
						>
							{text.secondary}
						</a>
					</Enter>
					<Enter
						as="p"
						order={6}
						className="flex items-center gap-2 text-sm text-muted-foreground"
					>
						<Check className="size-4 text-forest" aria-hidden="true" />
						{text.badges}
					</Enter>
				</div>
			</div>
		</section>
	);
}
