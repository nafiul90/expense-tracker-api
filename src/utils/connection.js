const mongoose = require("mongoose");
const { DB_URL } = require("../config");
const { UserRepository } = require("../repository");
const { createInitialUser } = require(".");

try {
	mongoose.connect(DB_URL, {
		useNewUrlParser: true,
		useUnifiedTopology: true,
	});
	console.log("Db Connected");
	const userRepo = new UserRepository();
	createInitialUser(userRepo);
} catch (error) {
	console.error("Error ============ ON DB Connection");
	console.log(error);
}

module.exports = mongoose;
