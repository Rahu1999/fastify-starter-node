import "reflect-metadata"
import { Methods } from "./enums/Methods.enum"
import { MetaDataKeys } from "./enums/MetaDataKeys.enum"
import { FastifyRequest } from "fastify";

interface RouteHandlerDescriptor extends PropertyDescriptor {
    value?: FastifyRequest;
  }

function routeBinder(method:string) {
    return function (path:string) {
        return function(target:any,key:string,desc:PropertyDescriptor) {
            Reflect.defineMetadata(MetaDataKeys.path,path,target,key)
            Reflect.defineMetadata(MetaDataKeys.method,method,target,key)
        }
    }
}

export const Get=routeBinder(Methods.Get)
export const Post=routeBinder(Methods.Post)
export const Patch=routeBinder(Methods.Patch)
export const Put=routeBinder(Methods.Put)
export const Delete=routeBinder(Methods.Delete)