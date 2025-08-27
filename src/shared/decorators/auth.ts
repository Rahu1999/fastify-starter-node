import { FastifyReply, FastifyRequest } from "fastify";
import config from "config"
import { Token } from "../Token";
import { MetaDataKeys } from "./routes/enums/MetaDataKeys.enum";

export function Auth() {
    return function(target:any,key:string,desc:PropertyDescriptor) {
        const middlewares = Reflect.getMetadata(MetaDataKeys.middleware,target,key)||[];
        Reflect.defineMetadata(
            MetaDataKeys.middleware,
            [...middlewares,AuthLogic],
            target,
            key
        )
    }
}


export function WebHookAuth() {
    return function(target:any,key:string,desc:PropertyDescriptor) {
        const middlewares = Reflect.getMetadata(MetaDataKeys.middleware,target,key)||[];
        Reflect.defineMetadata(
            MetaDataKeys.middleware,
            [...middlewares,AuthLogic],
            target,
            key
        )
    }
}

export function WebHookAuthLogic(req:FastifyRequest,res:FastifyReply,done) {
    const authorizationHeader = req.headers["authorization"];
    const token = extractTokenFromHeader(authorizationHeader);
    const isValid = Token.verifyHookToken(token);
    if(isValid){
        (res as any).locale=isValid
        done()
        return;
    }
    res.code(401).send({message:"UnAuthorized User"});
    done()
}

export function AuthLogic(req:FastifyRequest,res:FastifyReply,done) {
    const authorizationHeader = req.headers["authorization"];
    const token = extractTokenFromHeader(authorizationHeader);
    const isValid = Token.verifyToken(token);
    if(isValid){
        (res as any).locale=isValid
        done()
        return;
    }
    res.code(401).send({message:"UnAuthorized User"});
    done()
}




function extractTokenFromHeader(authHeader: string) {
    if (authHeader) {
        const parts = authHeader.split(" ");
        if (parts.length == 2) {
            const scheme = parts[0];
            const token = parts[1];
            if (/^Bearer$/i.test(scheme)) {
                return token;
            }
        }
    }
    return "";
}