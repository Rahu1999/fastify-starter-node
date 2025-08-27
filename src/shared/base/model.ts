import { Expose } from "class-transformer";
import { IsNumber, IsOptional, IsString, validate, ValidationError } from "class-validator";
import { BeforeInsert, BeforeUpdate, Column, DeleteDateColumn, PrimaryGeneratedColumn } from "typeorm";
import { Constants } from "../../utils/Contants";
import NumberUtil from "../../utils/number";
import { Utility } from "../../utils/utility";

export class BaseModel {
	constructor() {}

	@PrimaryGeneratedColumn("uuid")
	@IsString()
	@Expose()
	@IsOptional()
	id: string;

	@Column({ name: "created_at", type: "bigint", width: 17 })
	@IsNumber()
	@Expose()
	@IsOptional()
	createdAt: number;

	@Column({ name: "updated_at", type: "bigint", nullable: true, width: 17 })
	@IsNumber()
	@IsOptional()
	@Expose()
	updatedAt?: number;

	@IsNumber()
	@Expose()
	@DeleteDateColumn({
		name: "deleted_at",
		nullable: true,
		default: null,
		type: "bigint",
		width: 17,
	})
	@IsOptional()
	deletedAt?: number;

	@IsNumber()
	@Column({
		name: "deleted_at_virtual",
		default: 0,
		nullable: false,
		type: "int",
		transformer: [NumberUtil.bigintTransformerTypeOrm({ default: 0 })],
		width: 12,
	})
	@IsOptional()
	deletedAtVirtual: number;



	@BeforeInsert()
	createdStamps() {
		this.createdAt = Constants.currMillis();
	}

	@BeforeUpdate()
	updateStamps() {
		this.updatedAt = Constants.currMillis();
	}


	static async isValid(obj: any, data?: { skipMissingProperties?: boolean; throwErr?: boolean }) {
		try {
			const errors: ValidationError[] = await validate(obj, {
				validationError: { target: false, value: false },
				skipMissingProperties: data?.skipMissingProperties || false,
			});
			if (errors.length > 0) {
				if (data?.throwErr) {
					throw new Error("Validation Errors: " + errors);
				}
				return errors;
			}
			return true;
		} catch (error) {
			if (error instanceof Error) {
				throw error;
			}
			throw new Error("Unable to validate request: " + error);
		}
	}

	

	public cleanBodyParams() {
		return Utility.removeUndefinedFromObj(this);
	}

	sanitize() {
		return this;
	}

	insertSanitize() {
		delete this.createdAt;
		this.cleanBodyParams();
		return this;
	}

	updateSanitize() {
		this.cleanBodyParams();
		return this;
	}
}