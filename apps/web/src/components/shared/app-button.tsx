import { cn } from "@/lib/utils";
import { Button } from "../ui/button";

export default function AppButton({
	children,
	className,
	...props
}: {
	children: React.ReactNode;
} & React.ComponentProps<typeof Button>) {
	return (
		<Button
			className={cn("px-4 py-2 cursor-pointer", className)}
			{...props}
		>
			{children}
		</Button>
	);
}
