import z from "zod";

const createEnv = () => {
	const EnvSchema = z.object({
		API_URL: z.url(),
	});

	const envVars = {
		API_URL: process.env.NEXT_PUBLIC_API_URL,
	};

	const parsedEnv = EnvSchema.safeParse(envVars);

	if (!parsedEnv.success) {
		throw new Error(
			`Invalid env provided.
	The following variables are missing or invalid:
	${Object.entries(z.treeifyError(parsedEnv.error).properties ?? {})
		.map(([key, value]) => `- ${key}: ${value.errors.join(",")}`)
		.join("\n")}
	`,
		);
	}

	return parsedEnv.data ?? {};
};

export const env = createEnv();
