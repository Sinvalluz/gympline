import Link from "next/link";
import AppButton from "@/components/shared/app-button";
import { paths } from "@/config/path";

export default function HeroSection() {
	return (
		<section className="flex flex-col gap-28 ">
			<div className="flex flex-col gap-4 animate-left max-w-200">
				<div className="flex flex-col gap-3">
					<h2 className="font-bold text-foreground text-3xl lg:text-5xl">
						Acompanhe sua evolução na academia de forma inteligente
					</h2>
					<p className="text-sm font-normal text-foreground">
						Registre cargas, organize seus treinos e visualize seu progresso físico em um único lugar.
					</p>
				</div>
				<AppButton
					asChild
					className="w-max"
				>
					<Link href={paths.auth.register.path}>Começar gratuitamente</Link>
				</AppButton>
			</div>
			<div className="w-full border border-border h-100 lg:h-175 flex items-center justify-center text-4xl lg:text-6xl text-center rounded-4xl animate-up font-bold">
				Tela de exemplo da dashboard
			</div>
		</section>
	);
}
