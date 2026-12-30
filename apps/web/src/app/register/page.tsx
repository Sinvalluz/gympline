import Link from "next/link";
import AuthLayout from "@/components/layout/auth-layout";
import AuthHeader from "@/components/shared/auth/auth-header";
import { ScrollArea } from "@/components/ui/scroll-area";
import { paths } from "@/config/path";
import { RegisterForm } from "@/features/register";

export default function Register() {
	return (
		<AuthLayout>
			<section className="flex-1 overflow-y-auto flex items-center justify-center">
				<ScrollArea>
					<div className="animate-up flex flex-col gap-8 px-0 lg:px-16 xl:px-32 h-full">
						<AuthHeader
							title="Crie sua conta agora!"
							description="Comece a registrar seus treinos, acompanhar suas cargas e visualizar sua evolução."
						/>
						<RegisterForm />
						<p className="text-end text-foreground text-sm">
							Já tem uma conta?{" "}
							<Link
								href={paths.login.path}
								className="text-primary font-bold"
							>
								Entrar
							</Link>
						</p>
					</div>
				</ScrollArea>
			</section>
		</AuthLayout>
	);
}
