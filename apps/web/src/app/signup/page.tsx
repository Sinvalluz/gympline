import Link from "next/link";
import AuthLayout from "@/components/layout/auth-layout";
import AuthHeader from "@/components/shared/auth/auth-header";
import GymplineLogo from "@/components/shared/gympline-logo";
import { ScrollArea } from "@/components/ui/scroll-area";
import { paths } from "@/config/path";
import SignUpForm from "@/features/sign-up/components/sign-up-form";

export default function SignUp() {
	return (
		<AuthLayout>
			<section className="hidden lg:flex justify-center items-center flex-1 h-full">
				<GymplineLogo className="h-15" />
			</section>
			<section className="flex-1 overflow-y-auto flex items-center justify-center">
				<ScrollArea>
					<div className="animate-up flex flex-col gap-8 px-0 lg:px-16 xl:px-32 h-full">
						<AuthHeader
							title="Crie sua conta agora!"
							description="Comece a registrar seus treinos, acompanhar suas cargas e visualizar sua evolução."
						/>
						<SignUpForm />
						<p className="text-end text-foreground text-sm">
							Já tem uma conta?{" "}
							<Link
								href={paths.auth.signIn.path}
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
