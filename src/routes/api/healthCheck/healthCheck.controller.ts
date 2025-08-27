import { Service } from "typedi";
import { HealthCheckService } from "./healthCheck.service";
import { Controller } from "../../../shared/decorators/routes/controller";
import { Get } from "../../../shared/decorators/routes/routes";

@Service()
@Controller("/v1/healthCheck")
export class HealthCheck {
	constructor(private service: HealthCheckService) {}

	@Get("/")
	healthCheck() {
		console.time("sc");
		return this.service.checkStatus();
	}

	@Get("/server")
	checkServerHealth() {
		return { status: "success" };
	}
}
