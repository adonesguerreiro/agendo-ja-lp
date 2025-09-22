import FAQ from "./components/FAQ";
import Features from "./components/Features";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Pricing from "./components/Pricing";
import Statistics from "./components/Statistics";

export default function Home() {
	return (
		<main>
			<Hero />
			<Features />
			<Statistics />
			<Pricing />
			<FAQ />
			<Footer />
		</main>
	);
}
