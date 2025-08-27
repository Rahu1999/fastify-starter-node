import { getConnection, EntityTarget, ValueTransformer } from "typeorm";
import { JoinAttribute } from "typeorm/query-builder/JoinAttribute";

export class TypeOrmUtility {
	static getRelationsPropertyName(query: { expressionMap: { joinAttributes: JoinAttribute[] } }): string[];
	static getRelationsPropertyName(
		query: { expressionMap: { joinAttributes: JoinAttribute[] } },
		options?: { getAlias?: boolean }
	): { property: string; alias: string }[];

	static getRelationsPropertyName(
		query: { expressionMap: { joinAttributes: JoinAttribute[] } },
		options?: { getAlias?: boolean }
	) {
		if (options?.getAlias) {
			return query.expressionMap.joinAttributes.map((x) => ({
				property: x.entityOrProperty,
				alias: x.alias.name,
			}));
		}
		return query.expressionMap.joinAttributes.map((x) => x.entityOrProperty);
	}

	static getRelationAliasByPropertyName(
		query: { expressionMap: { joinAttributes: JoinAttribute[] } },
		propertyName: string
	): string;
	static getRelationAliasByPropertyName(
		query: { expressionMap: { joinAttributes: JoinAttribute[] } },
		propertyName: string,
		isLike: boolean
	): string;

	static getRelationAliasByPropertyName(
		query: { expressionMap: { joinAttributes: JoinAttribute[] } },
		propertyName: string,
		isLike?: boolean
	) {
		if (isLike) {
			return (
				query.expressionMap.joinAttributes.find((x) => (x.entityOrProperty as string).includes(propertyName))?.alias
					.name || null
			);
		}
		return query.expressionMap.joinAttributes.find((x) => x.entityOrProperty == propertyName)?.alias.name || null;
	}

	static getEntityMetaData(data: EntityTarget<any>) {
		return getConnection()?.getMetadata(data);
	}
	static getTableNameFromEntity(data: EntityTarget<any>) {
		return getConnection()?.getMetadata(data)?.tableName;
	}

	static getEntityNameFromEntity(data: EntityTarget<any>) {
		return getConnection()?.getMetadata(data)?.name;
	}

	static getColKeys<K>(data: EntityTarget<K>) {
		return getConnection().getMetadata(data).propertiesMap;
	}

	static getDBColKeys<K>(data: EntityTarget<K>) {
		return getConnection()
			.getMetadata(data)
			.columns.map((x) => x.databaseName);
	}

	static getDBColKey<K>(data: EntityTarget<K>, key: keyof K) {
		let keyData = getConnection()
			.getMetadata(data)
			.columns.find((x) => x.propertyAliasName == key);
		if (keyData) {
			return keyData.databaseName;
		}
		return "";
	}

	static getDBColEntityMaps<K>(data: EntityTarget<K>) {
		return getConnection()
			.getMetadata(data)
			.columns.map((x) => [x.propertyName, x.databaseName])
			.reduce((acc, cur) => {
				acc[cur[0] as any] = cur[1];
				return acc;
			}, {});
	}

	static convertEntityToDB<K>(entity: EntityTarget<K>, data: any) {
		const dBColEntityMaps = this.getDBColEntityMaps(entity);
		const result = {};
		for (const key in data as any) {
			if (Object.prototype.hasOwnProperty.call(data, key)) {
				result[dBColEntityMaps[key]] = data[key];
			}
		}
		return result;
	}

	static getDBColKeysDefault<K>(data: EntityTarget<K>) {
		return getConnection()
			.getMetadata(data)
			.columns.map((x) => [x.databaseName, x.default])
			.reduce((acc, cur) => {
				acc[cur[0] as any] = cur[1];
				return acc;
			}, {});
	}

	static csvArrayTransformerTypeOrm(options?: { default?: any }): ValueTransformer {
		return {
			to: (entityValue: string[]) => {
				if (!entityValue?.length) {
					return "*";
				}
				return entityValue.join(",");
			},
			from: (databaseValue: string): string[] => {
				if (databaseValue == "*") {
					return ["*"];
				}
				return databaseValue.split(",");
			},
		};
	}

}
