import { DataSource } from "typeorm";
import typeOrmConfig from "./config/typeOrm.config";


export class DBInstance {
  private static instance:DataSource;

  static async getInstancePromise(): Promise<DataSource> {
    if(!DBInstance.instance){
        const x = await new DataSource(typeOrmConfig as any)
            .initialize();
        DBInstance.instance = x;
        return x;
    }
    return DBInstance.instance;
  }

  static getDBInstance(){
    return DBInstance.instance;
  }
}
