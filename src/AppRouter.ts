import { FastifyInstance } from "fastify";
import formBody from '@fastify/formbody'
import qs from "qs"
export class AppRouter {
  private static instance: FastifyInstance;

  static getInstance(): FastifyInstance {
    if (!AppRouter.instance) {
      AppRouter.instance = require("fastify")({
        ignoreTrailingSlash: true,
        // logger:true
        disableRequestLogging: true,
        logger: {
          level: 'info',
          transport: {
            target: 'pino-pretty',
            options: {
              colorize: true,
              translateTime: 'SYS:standard',
              ignore: 'pid,hostname',
            },
          },
        },
      })
      AppRouter.instance.register(formBody, { parser: str => qs.parse(str) })

        // ✅ Use preHandler to access parsed body
      AppRouter.instance.addHook('preHandler', async (request, reply) => {
        request.log.info({
          method: request.method,
          url: request.url,
          body: request.body,
          query: request.query,
        }, 'Incoming request with parsed body');
      });


    }
    return AppRouter.instance;
  }
}
