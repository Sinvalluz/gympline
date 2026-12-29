import { api } from "@/lib/api-client";
import type { SignUpFormData } from "../types/sign-up-form-data";
import type { SignUpResponseData } from "../types/sign-up-response-data";

export default async function SignUpRequest(data: SignUpFormData) {
	return await api.post<SignUpResponseData>("/auth/register", data);
}
