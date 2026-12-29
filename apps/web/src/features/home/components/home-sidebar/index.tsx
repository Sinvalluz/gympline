import Link from "next/link";
import GymplineLogo from "@/components/shared/gympline-logo";
import { Sidebar, SidebarContent, SidebarFooter, SidebarHeader } from "@/components/ui/sidebar";
import { paths } from "@/config/path";
import HomeSidebarLink from "./home-sidebar-link";

export default function HomeSidebar() {
	return (
		<Sidebar>
			<SidebarHeader className="p-3">
				<Link href={paths.home.path}>
					<GymplineLogo className="h-8 w-max" />
				</Link>
			</SidebarHeader>
			<SidebarContent className="px-3 pt-5">
				<div className="flex flex-col gap-2">
					<HomeSidebarLink
						href={paths.home.path}
						variant={"secondary"}
					>
						Início
					</HomeSidebarLink>

					<HomeSidebarLink
						href={paths.home.path}
						variant={"secondary"}
					>
						Sobre
					</HomeSidebarLink>

					<div className="bg-border h-0.5 w-full"></div>
					<HomeSidebarLink
						href={paths.auth.signIn.path}
						variant={"secondary"}
					>
						Login
					</HomeSidebarLink>

					<HomeSidebarLink
						href={paths.auth.register.path}
						variant={"default"}
					>
						Cadastro
					</HomeSidebarLink>
				</div>
			</SidebarContent>
			<SidebarFooter />
		</Sidebar>
	);
}
