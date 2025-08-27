import { FastifyInstance } from "fastify";
import formBody from '@fastify/formbody';
import qs from "qs";
import morgan from "morgan";
import fastifyExpress from '@fastify/express';

export class AppRouter {
  private static instance: FastifyInstance;

  static getInstance(): FastifyInstance {
    if (!AppRouter.instance) {
      AppRouter.instance = require("fastify")({
        ignoreTrailingSlash: true
      });

      // Register form body parser
      AppRouter.instance.register(formBody, { parser: str => qs.parse(str) });

      // Register fastify-express to use express-style middleware
      AppRouter.instance.register(fastifyExpress).then(() => {
        // Custom morgan format: logs method, url, and request body
        AppRouter.instance.use(
          morgan((tokens, req, res) => {
            const body = JSON.stringify(req.body || {});
            return [
              tokens.method(req, res),
              tokens.url(req, res),
              'Body:',
              body,
              '- Status:',
              tokens.status(req, res)
            ].join(' ');
          })
        );
      });
    }
    return AppRouter.instance;
  }
}
