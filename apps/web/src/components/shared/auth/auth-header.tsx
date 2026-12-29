import Link from "next/link";
import { paths } from "@/config/path";
import GymplineLogo from "../gympline-logo";

type AuthHeaderProps = {
	title: string;
	description: string;
};

export default function AuthHeader({ title, description }: AuthHeaderProps) {
	return (
		<header className="flex flex-col gap-8">
			<Link
				href={paths.home.path}
				className="lg:hidden"
			>
				<GymplineLogo className="h-10 w-max" />
				<h1 className="hidden">Gympline</h1>
			</Link>
			<div className="flex flex-col gap-2">
				<h2 className="text-[32px] font-bold">{title}</h2>
				<p className="text-sm font-medium">{description}</p>
			</div>
		</header>
	);
}
