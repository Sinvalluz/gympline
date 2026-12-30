import type z from "zod";
import type { RegisterRequestSchema } from "./register-request-schema.js";

export type RegisterRequestDto = z.infer<typeof RegisterRequestSchema>;
