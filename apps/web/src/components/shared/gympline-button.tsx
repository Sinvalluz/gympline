import { Button } from "../ui/button";

export default function GymplineButton({
	children,
	...props
}: {
	children: React.ReactNode;
} & React.ComponentProps<typeof Button>) {
	return (
		<Button
			className="cursor-pointer px-4 py-2"
			{...props}
		>
			{children}
		</Button>
	);
}
