import { getConnection, QueryRunner, Repository } from "typeorm";
import { IsolationLevel } from "typeorm/driver/types/IsolationLevel";
import { DBInstance } from "../DBInstance";

export class Transaction<T> {
	queryRunner: QueryRunner;
	constructor(private repo?: Repository<T>) {
		const manager = repo?.manager || DBInstance.getDBInstance().manager;
		this.queryRunner = manager.connection.createQueryRunner();
	}
	async start(isolationLevel: IsolationLevel = "READ UNCOMMITTED") {
		console.trace("transaction start trace");
		await this.queryRunner.startTransaction(isolationLevel);
		return this;
	}
	async commit() {
		console.trace("transaction committed");
		await this.queryRunner.commitTransaction();
		return this.queryRunner.release();
	}
	async rollBack() {
		try {
			console.trace("transaction released");
			let res = await this.queryRunner.rollbackTransaction();
			return this.queryRunner.release();
		} catch (error) {}
	}

	get manager() {
		return this.queryRunner.manager;
	}
}
