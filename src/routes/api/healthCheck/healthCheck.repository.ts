import { Service } from "typedi";


@Service()
export class HealthCheckRepository {
	async dbHealthCheck() {
		// connect type orm
		return true;
	}
}
