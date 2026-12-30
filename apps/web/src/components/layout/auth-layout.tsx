import GymplineLogo from "../shared/gympline-logo";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
	return (
		<div className="min-h-dvh flex p-4 justify-center gap-4 w-full items-baseline lg:items-center">
			<section className="hidden lg:flex justify-center items-center flex-1 h-full">
				<GymplineLogo className="h-15" />
			</section>
			{children}
		</div>
	);
}
