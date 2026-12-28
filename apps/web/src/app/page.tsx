import HomeHeader from "@/features/home/components/home-header";
import HomeSidebar from "@/features/home/components/home-sidebar";

export default function Home() {
	return (
		<>
			<HomeSidebar />
			<div className="min-h-screen flex-1 min-w-0 relative space-y-16">
				<HomeHeader />
			</div>
		</>
	);
}
