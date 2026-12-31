import type { UserResponseDto } from "@gympline/contracts";
import { api } from "@/lib/api-client";

export default async function getAuthenticateUser() {
	const response = await api.get<UserResponseDto>("/auth/me");

	return response.data;
}
