"use client";

import { useQuery } from "@tanstack/react-query";
import getAuthenticateUser from "@/services/get-authenticate-user";

export default function useCurrentUser() {
	return useQuery({ queryKey: ["user"], queryFn: getAuthenticateUser, retry: false, staleTime: 0 });
}
