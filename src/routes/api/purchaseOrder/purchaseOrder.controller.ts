
import { plainToInstance } from "class-transformer";
import { ValidationError } from "class-validator";
import { FastifyReply, FastifyRequest } from "fastify";
import { Service } from "typedi";
import { Auth } from "../../../shared/decorators/auth";
import { Controller } from "../../../shared/decorators/routes/controller";
import { Get, Post } from "../../../shared/decorators/routes/routes";
import { PurchaseOrderService } from "./purchaseOrder.service";
import { PurchaseOrderSubmitDto } from "./dto/saveDto";


@Controller('/v1/purchaseOrder')
@Service()
export class PurchaseOrderController {
    constructor(
       private purchaseOrderService : PurchaseOrderService
    ) {
    }

    @Post("/submit")
    @Auth()
    async submit(req: FastifyRequest, res: FastifyReply) {
        const instanceBody = plainToInstance(PurchaseOrderSubmitDto, req.body, { excludeExtraneousValues: true });
        const isValid = await instanceBody.isValid()
                if(Array.isArray(isValid)&&isValid[0] instanceof ValidationError){
            return isValid
        }
        return this.purchaseOrderService.submit(instanceBody.orgId)
    }

}