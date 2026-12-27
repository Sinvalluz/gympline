import { Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarHeader } from "../ui/sidebar";

export default function GymplineSidebar() {
	return (
		<Sidebar>
			<SidebarHeader />
			<SidebarContent>
				Sidebar
				<SidebarGroup />
				<SidebarGroup />
			</SidebarContent>
			<SidebarFooter />
		</Sidebar>
	);
}
