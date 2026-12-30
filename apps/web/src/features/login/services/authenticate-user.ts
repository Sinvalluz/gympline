import type { LoginRequestDto, LoginResponseDto } from "@gympline/contracts";
import { api } from "@/lib/api-client";

export default async function authenticateUser(data: LoginRequestDto) {
	return await api.post<LoginResponseDto>("/auth/login", data);
}
