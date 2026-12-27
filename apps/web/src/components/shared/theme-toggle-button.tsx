"use client";

import { useTheme } from "next-themes";
import { Button } from "../ui/button";
import { MoonIcon } from "../ui/moon-icon";
import { SunIcon } from "../ui/sun-icon";

export function ThemeToggleButton({ ...props }: React.ComponentProps<"button">) {
	const { theme, setTheme } = useTheme();

	function toggleTheme() {
		setTheme(theme === "light" ? "dark" : "light");
	}

	return (
		<Button
			size={"icon"}
			type="button"
			onClick={toggleTheme}
			className="cursor-pointer rounded-full border-0 text-foreground relative bg-transparent hover:bg-transparent"
			{...props}
		>
			<SunIcon className="absolute size-6 lg:size-4 scale-100 dark:scale-0" />
			<MoonIcon className="absolute size-6 lg:size-4 scale-0 dark:scale-100" />
		</Button>
	);
}
