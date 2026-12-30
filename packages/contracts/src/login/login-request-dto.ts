import type z from "zod";
import type { LoginRequestSchema } from "./login-request-schema.js";

export type LoginRequestDto = z.infer<typeof LoginRequestSchema>;
