"use client";

import { Footer } from "@/components/sections/Footer";
import { Header } from "@/components/sections/Header";
import { type Messages, useLocale } from "@/i18n/locale";

export type LegalContent = Messages<{
	title: string;
	updated: string;
	summary: string;
	sections: { title: string; paragraphs: string[] }[];
}>;

export function LegalPage({ content }: { content: LegalContent }) {
	const { locale } = useLocale();
	const { title, updated, summary, sections } = content[locale];

	return (
		<div id="top">
			<Header />
			<main className="page-container max-w-3xl py-16 sm:py-24">
				<h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
					{title}
				</h1>
				<p className="mt-3 text-sm text-muted-foreground">{updated}</p>
				<p className="mt-8 rounded-2xl bg-muted p-6 text-base leading-relaxed">
					{summary}
				</p>
				{sections.map((section, index) => (
					<section key={section.title} className="mt-10">
						<h2 className="text-xl font-semibold">
							{index + 1}. {section.title}
						</h2>
						{section.paragraphs.map((paragraph) => (
							<p
								key={paragraph}
								className="mt-3 leading-relaxed text-muted-foreground"
							>
								{paragraph}
							</p>
						))}
					</section>
				))}
			</main>
			<Footer />
		</div>
	);
}
