import { Service } from "typedi";

@Service()
export class PurchaseOrderService {
  constructor(
  ) { }


  submit(orgId:string) {
    console.log("reached",orgId)
    return {
      orgId:orgId,
    }
  }



}