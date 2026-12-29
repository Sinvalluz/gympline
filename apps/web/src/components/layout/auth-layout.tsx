export default function AuthLayout({ children }: { children: React.ReactNode }) {
	return (
		<div className="min-h-dvh flex p-4 justify-center gap-4 w-full items-baseline lg:items-center">{children}</div>
	);
}
