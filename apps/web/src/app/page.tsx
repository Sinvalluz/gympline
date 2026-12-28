import HomeFooter from "@/features/home/components/home-footer";
import HomeHeader from "@/features/home/components/home-header";
import HomeMain from "@/features/home/components/home-main";
import HomeSidebar from "@/features/home/components/home-sidebar";

export default function Home() {
	return (
		<>
			<HomeSidebar />
			<div className="min-h-screen flex-1 min-w-0 relative">
				<HomeHeader />
				<HomeMain />
				<HomeFooter />
			</div>
		</>
	);
}
