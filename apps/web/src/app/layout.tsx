import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { SidebarProvider } from "@/components/ui/sidebar";
import HomeSidebar from "@/features/home/components/home-sidebar";
import { ThemeProvider } from "@/providers/theme-provider";

const inter = Inter({
	weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
	title: "Gympline",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
	return (
		<html
			lang="pt"
			className={`${inter.className} h-full antialiased`}
			suppressHydrationWarning
		>
			<body className="min-h-full flex flex-col">
				<SidebarProvider defaultOpen={false}>
					<HomeSidebar />
					<ThemeProvider
						attribute="class"
						defaultTheme="system"
						enableSystem
						disableTransitionOnChange
					>
						{children}
					</ThemeProvider>
				</SidebarProvider>
			</body>
		</html>
	);
}
