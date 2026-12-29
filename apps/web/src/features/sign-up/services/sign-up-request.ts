import type { RegisterRequest, RegisterResponse } from "@gympline/contracts";
import { api } from "@/lib/api-client";

export default async function SignUpRequest(data: RegisterRequest) {
	return await api.post<RegisterResponse>("/auth/register", data);
}
