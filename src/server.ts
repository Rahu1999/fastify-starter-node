import { FastifyInstance } from 'fastify';
import Container from 'typedi';
import { AppRouter } from './AppRouter';
import { DBInstance } from './DBInstance';
import {HooksMain} from "./hooks/hooks"
import { PurchaseOrderController } from './routes/api/purchaseOrder/purchaseOrder.controller';
import { HealthCheck } from './routes/api/healthCheck/healthCheck.controller';

async function main() {
	let app = AppRouter.getInstance();
	await createDBConnection()
	registerHelmet(app)
	HooksMain()
	initializeAllControllers()
	return app;
}

function initializeAllControllers() {
	Container.get(PurchaseOrderController)
	Container.get(HealthCheck)
}
async function createDBConnection() {

	try {
		const connection = await DBInstance.getInstancePromise();
		console.info("DB Connected");
		return connection;
	} catch (error) {
		return console.log(error);
	}
}

function registerHelmet(app:FastifyInstance) {
	app.register(
		require('@fastify/helmet'),
		{ contentSecurityPolicy: false,global:true }
	  )
}

export {
	main,
};
