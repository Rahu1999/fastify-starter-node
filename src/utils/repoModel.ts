import { Expose } from "class-transformer";
import { IsNumber, IsOptional, IsString, validate, ValidationError } from "class-validator";
import { BeforeInsert, BeforeUpdate, Column, DeleteDateColumn, PrimaryGeneratedColumn } from "typeorm";
import { Constants } from "./Contants";
import NumberUtil from "./number";
import { Utility } from "./utility";

export class RepositoryModel {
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
		// onUpdate:"CASCADE"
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

	@Column({ name: "created_by", default: null, width: 36, nullable: true })
	@IsString()
	@Expose()
	createdBy?: string;

	@Column({ name: "updated_by", default: null, width: 36, nullable: true })
	@IsString()
	@Expose()
	@IsOptional()
	updatedBy?: string;

	orgId?: string;

	@BeforeInsert()
	createdStamps() {
		this.createdAt = Constants.currMillis();
	}

	@BeforeUpdate()
	updateStamps() {
		this.updatedAt = Constants.currMillis();
	}

	setUpdatedBy(id: string) {
		this.updatedBy = id;
		return this;
	}

	setOrgId(id: string) {
		this.orgId = id;
		return this;
	}

	setCreatedBy(id: string) {
		this.createdBy = id;
		return this;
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

	public async isValid(data?: { skipMissingProperties?: boolean; throwErr?: boolean }): Promise<boolean | ValidationError[]> {
		return RepositoryModel.isValid(this, data);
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
