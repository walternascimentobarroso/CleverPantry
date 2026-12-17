import { Demo } from "@/components/sections/Demo";
import { Faq } from "@/components/sections/Faq";
import { Features } from "@/components/sections/Features";
import { FinalCta } from "@/components/sections/FinalCta";
import { Footer } from "@/components/sections/Footer";
import { Header } from "@/components/sections/Header";
import { Hero } from "@/components/sections/Hero";
import { HowItWorks } from "@/components/sections/HowItWorks";

export default function Home() {
	return (
		<div id="top">
			<Header />
			<main>
				<Hero />
				<Demo />
				<Features />
				<HowItWorks />
				<Faq />
				<FinalCta />
			</main>
			<Footer />
		</div>
	);
}
