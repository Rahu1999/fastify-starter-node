import { requestInterceptorHook } from "./reqInterceptor.hook";
import { responseInterceptorHook } from "./responseInterceptor.hook";

export function HooksMain() {
    requestInterceptorHook()
    responseInterceptorHook()
}