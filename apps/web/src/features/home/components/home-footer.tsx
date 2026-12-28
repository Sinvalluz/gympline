import GymplineLogo from "@/components/shared/gympline-logo";

export default function HomeFooter() {
	return (
		<footer className="border-t py-16 px-4 lg:px-28">
			<div className="flex flex-col gap-6 lg:flex-row lg:gap-0 lg:justify-between lg:items-center">
				<div className="lg:max-w-36 space-y-3">
					<GymplineLogo className="w-max h-8" />
					<p className="text-xs font-medium">
						Acompanhe sua evolução na academia através de registros de cargas, histórico de treinos e
						métricas de desempenho.
					</p>
				</div>
				<div className="flex justify-between lg:flex-col lg:justify-center lg:gap-4">
					<h3 className="font-semibold">Produto</h3>
					<ul className="space-y-4 w-27">
						<li className="hover:-translate-y-0.5 transition text-sm">Funcionalidades</li>
						<li className="hover:-translate-y-0.5 transition text-sm">Recursos</li>
						<li className="hover:-translate-y-0.5 transition text-sm">Demonstração</li>
					</ul>
				</div>
				<div className="bg-border h-px lg:hidden"></div>
				<div className="flex justify-between lg:flex-col lg:justify-center lg:gap-4">
					<h3 className="font-semibold">Contato</h3>
					<ul className="space-y-4 w-27">
						<li className="hover:-translate-y-0.5 transition text-sm">
							<a href="https://github.com/Sinvalluz">GitHub</a>
						</li>
						<li className="hover:-translate-y-0.5 transition text-sm">
							<a href="https://www.linkedin.com/in/sinval-luz-268707229/">LinkedIn</a>
						</li>
						<li className="hover:-translate-y-0.5 transition text-sm">
							<a href="mailto:contato.sinvalluz@gmail.com">E-mail</a>
						</li>
					</ul>
				</div>
				<p className="text-center">© 2026 gympline. Desenvolvido por Sinval Luz.</p>
			</div>
		</footer>
	);
}
