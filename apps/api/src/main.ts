import fastifyCookie from "@fastify/cookie";
import { fastifyCors } from "@fastify/cors";
import fastifySwagger from "@fastify/swagger";
import type { ResponseError } from "@gympline/contracts";
import ScalarApiReference from "@scalar/fastify-api-reference";
import fastify, { type FastifyError } from "fastify";
import {
	jsonSchemaTransform,
	serializerCompiler,
	validatorCompiler,
	type ZodTypeProvider,
} from "fastify-type-provider-zod";
import z, { ZodError } from "zod";
import { pt } from "zod/locales";
import AppError from "./application/erros/app-error.js";
import { env } from "./infra/config/env.js";
import equipmentPlugin from "./infra/http/plugins/equipment-plugin.js";
import exercisePlugin from "./infra/http/plugins/exercise-plugin.js";
import { LoginPlugin } from "./infra/http/plugins/login-plugin.js";
import logoutPlugin from "./infra/http/plugins/logout-plugin.js";
import { mePlugin } from "./infra/http/plugins/me-plugin.js";
import muscleGroupPlugin from "./infra/http/plugins/muscle-group-plugin.js";
import { refreshPlugin } from "./infra/http/plugins/refresh-plugin.js";
import { RegisterPlugin } from "./infra/http/plugins/register-plugin.js";

async function main() {
	const app = fastify().withTypeProvider<ZodTypeProvider>();
	z.config(pt());

	app.setValidatorCompiler(validatorCompiler);
	app.setSerializerCompiler(serializerCompiler);

	app.register(fastifyCors, {
		origin: true,
		methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
		credentials: true,
	});

	app.register(fastifyCookie, {
		secret: env.COOKIE_SECRET,
	});

	// Tratamento de erros
	app.setErrorHandler((error: FastifyError, _, reply) => {
		if (error instanceof AppError) {
			return reply.code(error.statusCode).send({
				error: { code: error.code, message: error.message },
			} satisfies ResponseError);
		}

		if (error instanceof ZodError || error.code?.startsWith("FST_")) {
			return reply.code(400).send({
				error: {
					code: "VALIDATION_ERROR",
					message: error.message,
				},
			} satisfies ResponseError);
		}

		console.error(error);

		return reply.code(500).send({
			error: {
				code: "INTERNAL_SERVER_ERROR",
				message: "Erro interno do servidor",
			},
		} satisfies ResponseError);
	});

	// Config Swagger (Documentação da API)
	app.register(fastifySwagger, {
		openapi: {
			info: {
				title: "gympline API",
				description: "Sample backend service",
				version: "1.0.0",
			},
			servers: [],
		},
		transform: jsonSchemaTransform,
	});

	// Scalar (Documentação da API)
	app.register(ScalarApiReference, {
		routePrefix: "/docs",
	});

	// Registro de rotas
	app.register(RegisterPlugin);
	app.register(LoginPlugin);
	app.register(mePlugin);
	app.register(logoutPlugin);
	app.register(equipmentPlugin);
	app.register(muscleGroupPlugin);
	app.register(exercisePlugin);
	app.register(refreshPlugin);

	app.listen({ port: env.port, host: "0.0.0.0" }, (err) => {
		if (err) {
			app.log.error(err);
			process.exit(1);
		}

		console.log(`
🚀 servidor Rodando na porta http://localhost:${env.port}
📖 Documentação disponível em http://localhost:${env.port}/docs`);
	});
}

main();
