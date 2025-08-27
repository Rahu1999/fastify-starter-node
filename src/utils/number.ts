import { ValueTransformer } from "typeorm";
import { Constants } from "./Contants";

export default class NumberUtil {
	static converToNumber(data: string) {
		return +data || 0;
	}
	static floor(data: number) {
		return data | 0;
	}
	static roundTwoDecimals(data: number) {
		try {
			return Number(data.toFixed(2));
		} catch {
			return 0;
		}
	}
	static ceiling(data: number) {
		return +data | 1;
	}
	static randomNumber(length: number) {
		if (!length) length = 6;
		return Math.floor(Math.random() * Math.floor(length));
	}

	static pow(number: number, power: number) {
		return (+number || 0) ** (+power || 0);
	}

	static multiply(a: number, b: number) {
		return Number(a || 0) * Number(b || 0);
	}
	static multiplyBy100(a: number) {
		return NumberUtil.multiply(Number(a || 1), 100);
	}
	static divid(a: number, b: number) {
		return Number(a || 0) / Number(b || 0);
	}
	static dividBy100(a: number) {
		return NumberUtil.divid(Number(a || 0), 100);
	}

	static minus1By(a:number){
		return NumberUtil.sub(1,Number(a || 0));
	}

	static add(...args: number[]) {
		return args.reduce((acc, cur) => (acc += Number(cur || 0)), 0);
	}
	static sub(a: number, b: number) {
		return Number(a || 0) - Number(b || 0);
	}

	static bigintTransformerTypeOrm(options?: { default?: any }): ValueTransformer {
		return {
			to: (entityValue: number) => {
				if (entityValue == null || isNaN(entityValue)) {
					return options?.default ?? null;
				}
				return parseInt(String(entityValue / 1000), 10);
			},
			from: (databaseValue: string): number => {
				if (databaseValue == null || isNaN(databaseValue as any)) {
					return options?.default ?? null;
				}
				return parseInt(databaseValue, 10) * 1000;
			},
		};
	}

	static eodTransformerTypeOrm: ValueTransformer = {
		to: (entityValue: number) => parseInt(String(Constants.getLastStampToday(entityValue) / 1000), 10) || null,
		from: (databaseValue: string): number => parseInt(databaseValue, 10) * 1000 || null,
	};

	static filterNegative(digit: number) {
		if (digit < 0) {
			return 0;
		}
		return Number(digit) || 0;
	}

	static filterNegativeTransformerTypeOrm: ValueTransformer = {
		to: NumberUtil.filterNegative,
		from: NumberUtil.converToNumber,
	};

	static ColumnNumericTransformer: ValueTransformer = {
		to: (data: number) => {
			return data;
		},
		from: (data: string) => {
			return parseFloat(data);
		},
	};

	static sumOfArrayKey<K>(arr: K[], key: keyof K) {
		return arr.reduce((acc, cur) => (acc += cur[key] as unknown as number), 0);
	}

	//https://www.geeksforgeeks.org/haversine-formula-to-find-distance-between-two-points-on-a-sphere/
	static haversineInMeters(lat1: number, lon1: number, lat2: number, lon2: number) {
		const piConstant = 0.017453292519943295; // Math.PI / 180.0;
		let dLat = (lat2 - lat1) * piConstant;
		let dLon = (lon2 - lon1) * piConstant;

		lat1 = lat1 * piConstant;
		lat2 = lat2 * piConstant;

		let a = Math.pow(Math.sin(dLat / 2), 2) + Math.pow(Math.sin(dLon / 2), 2) * Math.cos(lat1) * Math.cos(lat2);
		return 12742000 * Math.asin(Math.sqrt(a));
		// 12742000 = 2 * 6371(earth radius in km) * 1000
	}
}

interface config {
	decimalOptions?: { scale: number; type: "round" | "ceil" | "floor" };
	floor?: 1 | 0;
	ceil?: 1 | 0;
	round?: 1 | 0;
}
