import z from "zod";

export const SignUpResponseSchema = z.object({});

export type SignUpResponseData = z.infer<typeof SignUpResponseSchema>;
