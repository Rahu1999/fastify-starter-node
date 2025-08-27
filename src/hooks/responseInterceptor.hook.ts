
import { FastifyReply, FastifyRequest } from "fastify";
import { AppRouter } from "../AppRouter";


export function responseInterceptorHook() {
	AppRouter.getInstance().addHook('preSerialization', (request:FastifyRequest, reply:FastifyReply, payload:any,done:Function) => {
		const err = null;
        const newPayload = {
            status:"success",
            data:payload
        }
		done(err,newPayload)
	})
}


