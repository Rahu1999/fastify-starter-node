import config from "config";

export class Constants {
	static discordSyncEntryChannel = "sync-entry-err";
	static millisInOneDay = 8.65e7;
	static currMillis = () => Date.now();
	static dateInstance = () => new Date();
	static getLastStampToday = (stamp?: number) => new Date(stamp).setHours(0, 0, 0, 0) + 8.65e7 - 1;
	static MB = 1048576;
	static indentNo = "1";
	static systemEmployeeId = "-100";
	static configGet = config.get.bind(config);
	static root = config.get("ROOT");
	static viewRoot = Constants.root + "v1/view/public/";
	static pdfRoot = Constants.viewRoot + "pdf/";
	static pdfRootMail = Constants.pdfRoot + "mail/";
	static msg91Base= "https://api.msg91.com/api/v5/"
	static emailTemplateIds() {
		return {
			materialGrnDispute: "materialGrnDispute",
			materialPoSend: "materialPoSend",
			materialPoCancel: "materialPoCancel",
			materialWastageClaim: "materialWastageClaim",
			materialPoResend: "materialPoResend",
		};
	}
	static isProduction = config.get("env") === "production";
	static isEnvLocal = config.get("env") === "local";

	static staticEnv() {
		return {
			staticBase: config.get("staticBase"),
		};
	}

	static smsProviderBase=this.msg91Base+"flow/";
}
