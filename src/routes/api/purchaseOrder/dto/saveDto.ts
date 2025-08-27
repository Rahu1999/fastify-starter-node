import { Exclude, Expose, plainToInstance, Type } from "class-transformer";
import {  IsNotEmpty,IsString } from "class-validator";
import { BaseDto } from "../../../../shared/base/dto";


@Exclude()
export class PurchaseOrderSubmitDto extends BaseDto{
    @IsString()
    @Expose()
    @IsNotEmpty()
    orgId:string;
}


