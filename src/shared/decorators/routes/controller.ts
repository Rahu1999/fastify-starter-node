import fastify, {
    FastifyInstance
} from "fastify";
import "reflect-metadata"
import Container from "typedi";
import {
    AppRouter
} from "../../../AppRouter"
import {
    MetaDataKeys
} from "./enums/MetaDataKeys.enum";


export function Controller(routePrefix: string) {
    const fastifyInstance = AppRouter.getInstance();
    return function (target: Function) {
        const properties = Object.getOwnPropertyNames(target.prototype);
        const reqPlugin = (app: FastifyInstance, opts, done) => {

            for (let i = 0; i < properties.length; i++) {
                const key = properties[i];
                if (Object.prototype.hasOwnProperty.call(target.prototype, key)) {
                    const routeHandler = target.prototype[key];
                    const path = Reflect.getMetadata(
                        MetaDataKeys.path,
                        target.prototype,
                        key
                    );
                    const method = Reflect.getMetadata(
                        MetaDataKeys.method,
                        target.prototype,
                        key
                    )
                    const middlewares = Reflect.getMetadata(MetaDataKeys.middleware, target.prototype, key) || [];
                    if (path) {
                        app[method](path, {preHandler:middlewares}, routeHandler.bind(Container.get(target)))
                    }
                }
            }

            done()
        }
        fastifyInstance.register(reqPlugin, {
            prefix: routePrefix
        })
    }
}