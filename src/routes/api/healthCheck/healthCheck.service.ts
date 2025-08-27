import { Service } from "typedi";
import { HealthCheckRepository } from "./healthCheck.repository";

@Service()
export class HealthCheckService {
	constructor(private healthCheckRepository: HealthCheckRepository) {}

	async checkStatus() {
		console.timeLog("sc");
		const dbCheck = await this.healthCheckRepository.dbHealthCheck();
		console.timeEnd("sc");
		return {
			server: "available",
			db: dbCheck ? "available" : "unavailable",
		};
	}
}
