import { FastifyReply, FastifyRequest } from "fastify";
import config from "config"
import { Token } from "../Token";
import { MetaDataKeys } from "./routes/enums/MetaDataKeys.enum";

export function Body(opt?:{validate?:boolean}) {
    return function(target:any,key:string,parameterIndex:number) {
        console.log("a")
    }
}

