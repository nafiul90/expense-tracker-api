const { UserModel } = require("../models");
const { UserRepository } = require("../repository");
const UserService = require("../services/user-service");
const errorHandler = require("../utils/errors/app-errors");
const {
	generatePassword,
	generateSalt,
	generateSignature,
	validatePassword,
	hasPermission,
} = require("../utils");
const shortid = require("shortid");
const permissionData = require("../utils/permissionData");
const { getQueryParams } = require("../repository/common");

const service = new UserService({
	repository: new UserRepository(),
	Model: UserModel,
	errorHandler,
	generatePassword,
	generateSalt,
	generateSignature,
	validatePassword,
	hasPermission,
	permissionData,
	generateShortId: shortid.generate,
});

exports.signUp = async (req, res) => {
	const data = await service.signUp(req.body);
	return res.json(data);
};

exports.signIn = async (req, res) => {
	const { email, password } = req.body;
	const data = await service.signIn({ email, password });
	return res.json(data);
};

exports.getProfile = async (req, res) => {
	const { _id } = req.user;
	const data = await service.getProfile(_id);
	return res.json(data);
};

exports.forgetPasswordLinkSend = async (req, res) => {
	const { email } = req.body;
	if (!email) {
		return res.status(400).send("Email is required.");
	}
	const result = await service.checkEmail(email);
	return res.status(result.status ? 200 : 400).send(result);
};

exports.resetPassByAuthCode = async (req, res) => {
	const { authCode, newPassword } = req.body;
	if (!authCode || !newPassword) {
		return res.status(400).send("authCode and newPassword is required.");
	}
	const status = await service.resetPasswordByAuthCode({
		authCode,
		newPassword,
	});
	if (status) {
		return res.status(200).send("Password reset successful.");
	} else {
		return res.status(200).send("Something went wrong");
	}
};

exports.deleteUser = async (req, res) => {
	const { id } = req.params;
	const data = await service.deleteUserById(id);
	return res.json(data);
};

exports.getAllUsers = async (req, res) => {
	const data = await service.getAll(getQueryParams(req.query));
	return res.json(data);
};

exports.createUser = async (req, res) => {
	const data = await service.createUser(req.body);
	return res.json(data);
};

exports.getUserById = async (req, res) => {
	const data = await service.createUser(req.body);
	return res.json(data);
};

exports.findUserById = async (req, res) => {
	const data = await service.findUserById(req.params.id);
	return res.json(data);
};

exports.updateUserById = async (req, res) => {
	let body = req.body;
	const data = await service.updateUserById(req.params.id, body);
	return res.json(data);
};
