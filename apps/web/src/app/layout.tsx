import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import AppProvider from "@/providers/app-provider";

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
				<AppProvider>{children}</AppProvider>
				<Toaster />
			</body>
		</html>
	);
}
