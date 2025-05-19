const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const { APP_SECRET } = require("../config");
const PERMISSION_DATA = require("./permissionData");
const User = require("../models/User");
const UserService = require("../services/user-service");
const { UserModel } = require("../models");

//Utility functions
const generateSalt = async () => {
	return await bcrypt.genSalt();
};
module.exports.generateSalt = generateSalt;

const generatePassword = async (password, salt) => {
	return await bcrypt.hash(password, salt);
};
module.exports.generatePassword = generatePassword;

const validatePassword = async (enteredPassword, savedPassword, salt) => {
	return (
		(await this.generatePassword(enteredPassword, salt)) === savedPassword
	);
};
module.exports.validatePassword = validatePassword;

const generateSignature = async (payload) => {
	try {
		return await jwt.sign(
			{
				_id: payload._id,
				role: payload.role,
				phone: payload.phone,
				type: payload.type,
			},
			APP_SECRET,
			{ expiresIn: "30d" }
		);
	} catch (error) {
		console.log(error);
		return error;
	}
};
module.exports.generateSignature = generateSignature;

module.exports.validateSignature = async (req) => {
	try {
		const signature = req.get("Authorization");
		const payload = await jwt.verify(signature.split(" ")[1], APP_SECRET);
		req.user = payload;
		return true;
	} catch (error) {
		return false;
	}
};

module.exports.FormateData = (data) => {
	if (data) {
		return { data };
	} else {
		return { data: null };
	}
};

const hasPermission = (operationName, permissionString) => {
	if (!permissionString) {
		return false;
	}
	const permissionNumber = PERMISSION_DATA[operationName].permissionNumber;

	const characterPosition = Math.floor(permissionNumber / 7);
	// if(characterPosition >= permissionString.length){
	//   return false;
	// }
	const bitPosition = permissionNumber % 7;

	const ascii = permissionString.charCodeAt(characterPosition);

	let binary = ascii.toString(2);

	if (binary.length < 7) {
		binary = "0".repeat(7 - binary.length) + binary;
	}
	if (binary.toString()[bitPosition] == "1") {
		return true;
	}
	return false;
};
exports.hasPermission = hasPermission;

exports.getCleanData = (data) => {
	for (let d in data) {
		if (data[d] === "" || data[d] == null) {
			delete data[d];
		}
	}

	return data;
};

const errorHandler = require("../utils/errors/app-errors");

exports.createInitialUser = async (userRepo) => {
	const users = await User.find();
	if (!users || users.length === 0) {
		const userService = new UserService({
			repository: userRepo,
			Model: UserModel,
			errorHandler,
			generatePassword,
			generateSalt,
			generateSignature,
			validatePassword,
			hasPermission,
		});
		// const response = await backendRequest(
		//     "POST",
		//     CHAT_REGISTER_URL,
		//     {
		//         fullName: "Admin",
		//         profilePicture: "",

		//     },
		//     {}
		//   );
		await userService.createUser({
			email: "admin@huril-studio.com",
			password: "huril-studio@2025",
			fullName: "Admin",
			// chatId:response.user._id.toString(),
			phone: "01966362744",
			// country:"",
			// state:"",
			// city:"",
		});
		console.log(
			"New user Created --> ",
			`Email:admin@huril-studio.com, password: huril-studio@2025`
		);
	} else {
		console.log("Database ready to go.");
	}
};
