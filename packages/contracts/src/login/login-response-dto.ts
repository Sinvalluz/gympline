import type z from "zod";
import type { LoginResponseSchema } from "./login-response-schema.js";

export type LoginResponseDto = z.infer<typeof LoginResponseSchema>;
