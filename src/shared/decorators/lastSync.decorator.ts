import { Constants } from "../../utils/Contants";

export const LastSyncResponseWrapper = () => {
	return (target: Object, propertyKey: String, descriptor: any) => {
		const temp = descriptor.value;
		const time = Constants.currMillis();
		descriptor.value = function (...args: []) {
			const result = temp.apply(this, args);
			if (result) {
				if (result instanceof Promise) {
					return result.then((x) => {
						return {
							res: x,
							lastSync: time,
						};
					});
				}
			}
			return result;
		};
	};
};
