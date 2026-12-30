"use client";

import type { ResponseError } from "@gympline/contracts";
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
import authenticateUser from "../services/authenticate-user";
import type { LoginFormData } from "../types/login-form-data";
import { LoginFormSchema } from "../types/login-form-schema";

export default function LoginForm() {
	const router = useRouter();
	const form = useForm<LoginFormData>({
		resolver: zodResolver(LoginFormSchema),
		defaultValues: {
			email: "",
			password: "",
		},
	});

	const loginMutate = useMutation({
		mutationFn: authenticateUser,
		onSuccess: (data) => {
			router.push(paths.dashboard.getHref());
			toast.success(data.data.message);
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

	function onSubmit({ email, password }: LoginFormData) {
		loginMutate.mutate({ email, password });
		form.reset();
	}
	return (
		<form
			onSubmit={form.handleSubmit(onSubmit)}
			className="flex flex-col gap-2"
		>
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

			<AppButton
				type="submit"
				className="h-13"
			>
				{loginMutate.isPending ? <Spinner /> : "Criar conta"}
			</AppButton>
		</form>
	);
}
