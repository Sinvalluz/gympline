import type { RegisterRequestDto, RegisterResponseDto } from "@gympline/contracts";
import { api } from "@/lib/api-client";

export default async function PostRegister(data: RegisterRequestDto) {
	return await api.post<RegisterResponseDto>("/auth/register", data);
}
