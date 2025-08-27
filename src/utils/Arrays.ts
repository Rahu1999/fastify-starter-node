import { instanceToPlain } from "class-transformer";
import { diff } from "deep-object-diff";
import _cloneDeep from "lodash.clonedeep";
import { DeepPartial } from "typeorm";
import { Utility } from "./utility";

export class ArrayUtils {
	static isStringArraySubset(mainArray: string[], subSetArray: string[]) {
		let isSubSet = true;

		const mainArrayObject = mainArray.reduce((acc, cur) => {
			acc[cur] = true;
			return acc;
		}, {});

		for (let i = 0; i < subSetArray.length; i++) {
			const subSet = subSetArray[i];
			if (!mainArrayObject[subSet]) {
				isSubSet = false;
				break;
			}
		}
		return isSubSet;
	}

	static convertToArray<T>(data: T | T[]): T[] {
		if (!Array.isArray(data)) {
			return [data];
		}
		return data;
	}

	static objectValuesArrayFlatUnq(data: { [key: string]: any[] }) {
		return [...new Set(Object.values(data).flat())];
	}

	static convertArrayToObj<T>(arr: T[], keys: (keyof T)[] | keyof T) {
		keys = ArrayUtils.convertToArray(keys) as (keyof T)[];
		if (!arr?.length) return {};
		return arr.reduce((acc, cur: any) => {
			const key = (keys as (keyof T)[]).map((x) => cur[x]).join("|");
			acc[key] = cur;
			return acc;
		}, {}) as { [key: string]: T };
	}

	static isEmptyObject(obj: { [key: string]: any }) {
		for (let name in obj) {
			if (obj.hasOwnProperty(name)) {
				return false;
			}
		}
		return true;
	}

	static convertArrayToObjArray<T>(arr: T[], keys: (keyof T)[] | keyof T) {
		keys = ArrayUtils.convertToArray(keys) as (keyof T)[];
		return arr.reduce((acc, cur: any) => {
			const key = (keys as (keyof T)[]).map((x) => cur[x]).join("|");
			if (!acc[key]) {
				acc[key] = [];
			}
			acc[key].push(cur);
			return acc;
		}, {}) as { [key: string]: T[] };
	}


	static createArrayToNullObj(arr: (number | string)[]) {
		return arr.reduce((acc, cur) => {
			acc[cur] = null;
			return acc;
		}, {});
	}

	static createArrayToHoldingObj(arr: (number | string)[]) {
		return arr.reduce((acc, cur) => {
			acc[cur] = 1;
			return acc;
		}, {});
	}

	static async customAsyncMap<T, K = T>(arr: T[], cb: (data: T) => Promise<K>) {
		const resultArray = [];
		for (let i = 0; i < arr.length; i++) {
			const el = arr[i];
			resultArray.push(await cb(el));
		}
		return resultArray;
	}

	static initializeArrayIfNot(data: any[]) {
		if (!data?.length) {
			data = [];
		}
		return data;
	}

	static convertToCSV(arr) {
		const array = [Object.keys(arr[0])].concat(arr);

		return array
			.map((it) => {
				return Object.values(it).toString();
			})
			.join("\n");
	}

	static getNestedKeyValue(objData: any, keys: string[]) {
		if (!objData) return null;
		if (!keys?.length) return objData;
		const key = keys.shift();
		if (typeof objData[key] == "object" && !Array.isArray(objData[key])) {
			return ArrayUtils.getNestedKeyValue(objData[key], keys);
		}
		return objData[key];
	}

	extractAndReturnObj(data: { [key: string]: any }) {
		return { ...data };
	}

	static cloneDeep(obj: any) {
		return _cloneDeep(obj);
	}

	static initializeUnsaved<K>(unsaved: { error: string; data: K }[]) {
		return {
			set: (error: string, data: K) => {
				unsaved.push({
					error,
					data,
				});
				return unsaved;
			},
			get: () => unsaved,
		} as initializeUnsavedReturnType<K>;
	}

	static getDiff<K>(ogData: DeepPartial<K>, newData: DeepPartial<K>) {
		return instanceToPlain(
			Utility.removeDuplicateFromObj(this.cloneDeep(newData) as object, this.cloneDeep(ogData) as object)
		);
	}

	static getDiffOgValues<K>(diff: DeepPartial<K>, ogData: DeepPartial<K>) {
		return Object.keys(diff).reduce((acc, cur) => {
			if (Object.prototype.hasOwnProperty.call(ogData, cur)) {
				acc[cur] = ogData[cur];
			}
			return acc;
		}, {});
		// return ogData;
	}

	static createArrayChunks(arr: any[], size: number) {
		return [].concat.apply(
			[],
			arr.map((_, i) => (i % size ? [] : [arr.slice(i, i + size)]))
		);
	}
}

export type initializeUnsavedReturnType<T> = {
	set: (error: string, data: T) => { error: string; data: T }[];
	get: () => { error: string; data: T }[];
};
