import config from "config"
import { Service } from "typedi";

@Service()
export class Token {
	constructor() {}

	static secretJson = require(config.get("apiKeysPath"))

	static secretHookJson = require(config.get("apiKeysPath"))

	static verifyToken(token: string) {
		if(this.secretJson[token]){
			return this.secretJson[token];
		}
		return false;
	}

	static verifyHookToken(token: string) {
		if(this.secretHookJson[token]){
			return this.secretHookJson[token];
		}
		return false;
	}

}
