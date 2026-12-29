"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import type { AxiosError } from "axios";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import AppButton from "@/components/shared/app-button";
import AuthInputGroup from "@/components/shared/auth/auth-input-group";
import { Spinner } from "@/components/ui/spinner";
import { paths } from "@/config/path";
import type { ResponseError } from "@/types/response-error";
import PostRegister from "../services/post-register";
import type { RegisterFormData } from "../types/register-form-data";
import { RegisterFormSchema } from "../types/register-form-schema";

export default function RegisterForm() {
	const router = useRouter();
	const form = useForm<RegisterFormData>({
		resolver: zodResolver(RegisterFormSchema),
		defaultValues: {
			name: "",
			email: "",
			password: "",
			confirmPassword: "",
		},
	});

	const registering = useMutation({
		mutationFn: PostRegister,
		onSuccess: () => {
			router.push(paths.dashboard.getHref());
		},
		onError: (error: AxiosError<ResponseError>) => {
			console.error(error);
			toast.error(
				error.response
					? error.response?.data.error.message
					: "Erro ao tentar fazer o cadastro. Tente novamente mais tarde.",
				{
					position: "bottom-right",
				},
			);
		},
	});

	function onSubmit(data: RegisterFormData) {
		registering.mutate(data);
		form.reset();
	}
	return (
		<form
			onSubmit={form.handleSubmit(onSubmit)}
			className="flex flex-col gap-2"
		>
			<AuthInputGroup
				label="Nome de usuário"
				name="name"
				control={form.control}
				placeholder="Seu nome"
				type="text"
				maxLength={100}
			/>
			<AuthInputGroup
				label="Email"
				name="email"
				control={form.control}
				placeholder="email@exemplo.com"
				type="email"
				maxLength={100}
			/>
			<AuthInputGroup
				label="Senha"
				name="password"
				control={form.control}
				placeholder="••••••••"
				type="password"
				maxLength={100}
			/>
			<AuthInputGroup
				label="Confirmação de senha"
				name="confirmPassword"
				control={form.control}
				placeholder="••••••••"
				type="password"
				maxLength={100}
			/>

			<AppButton
				type="submit"
				className="h-13"
			>
				{registering.isPending ? <Spinner /> : "Criar conta"}
			</AppButton>
		</form>
	);
}
