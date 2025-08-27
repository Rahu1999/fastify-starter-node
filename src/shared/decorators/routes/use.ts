import "reflect-metadata"

import { MetaDataKeys } from "./enums/MetaDataKeys.enum"

export function Use(middleware:any) {
    return function(target:any,key:string,desc:PropertyDescriptor) {
        const middlewares = Reflect.getMetadata(MetaDataKeys.middleware,target,key)||[];
        Reflect.defineMetadata(
            MetaDataKeys.middleware,
            [...middlewares,middleware],
            target,
            key
        )
    }
}