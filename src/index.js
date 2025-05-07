const express = require("express");
const { PORT } = require("./config");
const expressApp = require("./express-app");
const errorHandler = require("./utils/errors");
const cors = require("cors");
require("./utils/connection");

console.log("Initializing the user service");
const app = express();

app.use(cors());
app.use(express.json({ limit: "50mb" }));
expressApp(app);
errorHandler(app);

app.listen(PORT, () => {
	console.log(`listening to port ${PORT}`);
})
	.on("error", (err) => {
		console.log(err);
		process.exit();
	})
	.on("close", () => {
		// channel.close();
	});

// module.exports = process.env.NODE_ENV === "prod" ? serverless(app) : null
