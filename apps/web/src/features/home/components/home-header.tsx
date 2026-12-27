"use client";

import Link from "next/link";
import GymplineButton from "@/components/shared/gympline-button";
import GymplineLogo from "@/components/shared/gympline-logo";
import { ThemeToggleButton } from "@/components/shared/theme-toggle-button";
import { MenuIcon } from "@/components/ui/menu-icon";
import { useSidebar } from "@/components/ui/sidebar";
import { paths } from "@/config/path";

export default function HomeHeader() {
	const { toggleSidebar } = useSidebar();
	return (
		<header className="sticky top-0 z-50 flex h-18 items-center justify-between border-b border-border bg-background px-4 lg:px-8">
			<MenuIcon
				duration={1}
				className="text-foreground size-8 lg:hidden"
				onClick={() => {
					toggleSidebar();
				}}
			/>
			<Link href={paths.home.path}>
				<GymplineLogo className="h-8 text-foreground" />
				<h1 hidden>gympline</h1>
			</Link>
			<nav className="flex items-center gap-2">
				<div className="hidden lg:flex items-center gap-2">
					<Link href={paths.home.path}>
						<GymplineButton variant={"secondary"}>Início</GymplineButton>
					</Link>

					<Link href={paths.home.path}>
						<GymplineButton variant={"secondary"}>Sobre</GymplineButton>
					</Link>
					<div className="bg-border h-6 w-0.5 "></div>
					<Link href={paths.auth.signIn.path}>
						<GymplineButton variant={"secondary"}>Login</GymplineButton>
					</Link>

					<Link href={paths.auth.signUp.path}>
						<GymplineButton>Cadastro</GymplineButton>
					</Link>
				</div>
				<ThemeToggleButton />
			</nav>
		</header>
	);
}
