"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Spinner } from "@/components/ui/spinner";
import useCurrentUser from "@/hooks/use-current-user";

export default function Dashboard() {
	const { data: user, isLoading, isError } = useCurrentUser();
	const router = useRouter();
	useEffect(() => {
		if (isError) {
			router.replace("/login");
		}
	}, [isError, router]);

	if (isLoading) {
		return (
			<div className="h-screen flex items-center justify-center">
				<Spinner />
			</div>
		);
	}

	if (isError || !user) {
		return null;
	}

	return (
		<div>
			<h1>{user.name}</h1>
		</div>
	);
}
