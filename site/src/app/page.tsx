import { Benefits } from "@/components/sections/Benefits";
import { Faq } from "@/components/sections/Faq";
import { Features } from "@/components/sections/Features";
import { FinalCta } from "@/components/sections/FinalCta";
import { Footer } from "@/components/sections/Footer";
import { Header } from "@/components/sections/Header";
import { Hero } from "@/components/sections/Hero";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Statement } from "@/components/sections/Statement";

export default function Home() {
	return (
		<div id="top">
			<Header />
			<main>
				<Hero />
				<Benefits />
				<Features />
				<HowItWorks />
				<div className="pt-24">
					<Statement />
				</div>
				<Faq />
				<FinalCta />
			</main>
			<Footer />
		</div>
	);
}
