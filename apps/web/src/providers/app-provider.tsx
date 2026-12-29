"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState } from "react";
import { SidebarProvider } from "@/components/ui/sidebar";
import { ThemeProvider } from "./theme-provider";

export default function AppProvider({ children }: { children: React.ReactNode }) {
	const [queryClient] = useState(() => new QueryClient({}));

	return (
		<SidebarProvider defaultOpen={false}>
			<QueryClientProvider client={queryClient}>
				<ThemeProvider
					attribute="class"
					defaultTheme="system"
					enableSystem
					disableTransitionOnChange
				>
					{children}
				</ThemeProvider>
			</QueryClientProvider>
		</SidebarProvider>
	);
}
