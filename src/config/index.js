const dotEnv = require("dotenv");

if (process.env.NODE_ENV !== "prod") {
	const configFile = `./.env.${process.env.NODE_ENV}`;
	dotEnv.config({ path: configFile });
} else {
	const configFile = `./.env`;
	dotEnv.config({ path: configFile });
}

console.log("env -> ", process.env.NODE_ENV, process.env.MONGODB_URI);

module.exports = {
	PORT: process.env.PORT ?? 8000,
	DB_URL: process.env.MONGODB_URI,
	APP_SECRET: process.env.APP_SECRET,
};
