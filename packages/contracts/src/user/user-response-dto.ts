import type z from "zod";
import type { UserResponseSchema } from "./user-response-schema.js";

export type UserResponseDto = z.infer<typeof UserResponseSchema>;
