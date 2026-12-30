import Link from "next/link";
import AuthLayout from "@/components/layout/auth-layout";
import AuthHeader from "@/components/shared/auth/auth-header";
import { ScrollArea } from "@/components/ui/scroll-area";
import { paths } from "@/config/path";
import LoginForm from "@/features/login/components/login-form";

export default function Login() {
	return (
		<AuthLayout>
			<section className="flex-1 overflow-y-auto flex items-center justify-center">
				<ScrollArea>
					<div className="animate-up flex flex-col gap-8 px-0 lg:px-16 xl:px-32 h-full">
						<AuthHeader
							title="Bem-vindo de volta!"
							description="Acesse sua conta e continue acompanhando sua evolução."
						/>
						<LoginForm />
						<p className="text-end text-foreground text-sm">
							Não possui uma conta?{" "}
							<Link
								href={paths.register.path}
								className="text-primary font-bold"
							>
								cadastrar-se
							</Link>
						</p>
					</div>
				</ScrollArea>
			</section>
		</AuthLayout>
	);
}
