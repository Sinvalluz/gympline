"use client";

import Link from "next/link";
import AppButton from "@/components/shared/app-button";
import GymplineLogo from "@/components/shared/gympline-logo";
import { ThemeToggleButton } from "@/components/shared/theme-toggle-button";
import { MenuIcon } from "@/components/ui/menu-icon";
import { useSidebar } from "@/components/ui/sidebar";
import { paths } from "@/config/path";

export default function HomeHeader() {
	const { toggleSidebar } = useSidebar();
	return (
		<header className="sticky top-0 z-50 flex h-18 items-center justify-between border-b border-border bg-background px-4 md:px-8">
			<MenuIcon
				duration={1}
				className="text-foreground size-8 md:hidden cursor-pointer"
				onClick={() => {
					toggleSidebar();
				}}
			/>
			<Link href={paths.home.path}>
				<GymplineLogo className="h-8 text-foreground" />
				<h1 hidden>gympline</h1>
			</Link>
			<nav className="flex items-center gap-2">
				<div className="hidden md:flex items-center gap-2">
					<Link href={paths.home.path}>
						<AppButton variant={"secondary"}>Início</AppButton>
					</Link>

					<Link href={paths.home.path}>
						<AppButton variant={"secondary"}>Sobre</AppButton>
					</Link>
					<div className="bg-border h-6 w-0.5"></div>
					<Link href={paths.auth.signIn.path}>
						<AppButton variant={"secondary"}>Login</AppButton>
					</Link>

					<Link href={paths.auth.register.path}>
						<AppButton>Cadastro</AppButton>
					</Link>
				</div>
				<ThemeToggleButton />
			</nav>
		</header>
	);
}
