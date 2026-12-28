import CardSection from "./card-section";
import HeroSection from "./hero-section";
import HomeCarousel from "./home-carousel";

export default function HomeMain() {
	return (
		<main className="px-4 lg:px-8 pt-46 pb-28 w-full flex flex-col gap-28">
			<HeroSection />
			<CardSection />
			<HomeCarousel />
		</main>
	);
}
