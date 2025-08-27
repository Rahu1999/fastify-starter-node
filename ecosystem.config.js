//pm2 start "npm run nuxt" --name LandingPageDev
const config = require("config");

module.exports = {
	apps: [
		{
			name: config.get("PM2.name"),
			exec_mode: config.get("PM2.execMode"),
			instances: config.get("PM2.instances"), //"max"
			script: "./dist/index.js",
			port: config.get("PM2.port"),
			args: "start",
			max_memory_restart: "2G",
			node_args: "--max_old_space_size=1500",
			merge_logs: true,
			env: {
				"NODE_ENV": config.get("NODE_ENV"),
			}
		},
	],
};
