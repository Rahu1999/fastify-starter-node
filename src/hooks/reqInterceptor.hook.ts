
import { FastifyRequest } from "fastify";
import { AppRouter } from "../AppRouter";


export function requestInterceptorHook() {
	AppRouter.getInstance().addHook('preHandler', (request:FastifyRequest, reply, done) => {
		if (!(request.url.includes("redirectSuccess")||request.url.includes("redirectFailure"))&&request?.body && JSON.stringify(request.body) != "{}") {
			//@ts-ignore
			if (request?.body?.data) {
				//@ts-ignore
				request.body = request.body.data;
			} else {
				reply.code(400).send({msg:"Invalid Request Body, Please Wrap Body in Data Key"})
				done()
				throw new Error("Invalid Request Body, Please Wrap Body in Data Key");
			}
		}
		done()
	})
}


