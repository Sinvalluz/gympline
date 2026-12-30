import type z from "zod";
import type { RegisterResponseSchema } from "./register-response-schema.js";

export type RegisterResponseDto = z.infer<typeof RegisterResponseSchema>;
