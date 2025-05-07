const {
	signUp,
	signIn,
	createUser,
	getProfile,
	updateUserById,
	getAllUsers,
	deleteUser,
	findUserById,
	forgetPasswordLinkSend,
	resetPassByAuthCode,
} = require("../controllers/user-controller");
const { auth, asyncMiddleware } = require("../middlewares");

module.exports = async (app) => {
	app.post("/signup", asyncMiddleware(signUp));

	app.post("/login", asyncMiddleware(signIn));

	app.get("/users", [auth], asyncMiddleware(getAllUsers));

	app.delete("/users/delete/:id", [auth], asyncMiddleware(deleteUser));

	app.get("/users/id/:id", [auth], asyncMiddleware(findUserById));

	app.post("/users/create", [auth], asyncMiddleware(createUser));

	app.put("/users/update/:id", [auth], asyncMiddleware(updateUserById));

	app.get("/profile", [auth], asyncMiddleware(getProfile));

	app.post(
		"/get-forget-password-link",
		asyncMiddleware(forgetPasswordLinkSend)
	);

	app.post(
		"/reset-password-by-auth-code",
		asyncMiddleware(resetPassByAuthCode)
	);
};
