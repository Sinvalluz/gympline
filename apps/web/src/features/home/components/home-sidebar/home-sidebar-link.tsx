import Link from "next/link";
import AppButton from "@/components/shared/app-button";

type HomeSidebarLinkProps = {
	href: string;
	children: React.ReactNode;
	variant: "link" | "default" | "outline" | "secondary" | "ghost" | "destructive" | null | undefined;
};

export default function HomeSidebarLink({ href, children, variant }: HomeSidebarLinkProps) {
	return (
		<AppButton
			variant={variant}
			className="w-full justify-baseline"
			asChild
		>
			<Link href={href}>{children}</Link>
		</AppButton>
	);
}
