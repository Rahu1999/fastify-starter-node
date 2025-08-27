import { ValidationError,validate } from "class-validator";

export class BaseDto {

    isValid(data?: { skipMissingProperties?: boolean; throwErr?: boolean }){
        return BaseDto.isValid(this,data)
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
}