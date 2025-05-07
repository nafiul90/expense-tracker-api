const { AuthorizeError } = require("../utils/errors/app-errors");
const { sendForgetPasswordMail } = require("../utils/mailHandler");

class UserService {
	constructor({
		repository,
		Model,
		errorHandler,
		generatePassword,
		generateSalt,
		generateSignature,
		validatePassword,
		permissionData,
		hasPermission,
		generateShortId,
		sendMail,
	}) {
		this.repository = repository;
		this.Model = Model;
		this.errorHandler = errorHandler;
		this.generatePassword = generatePassword;
		this.generateSalt = generateSalt;
		this.generateSignature = generateSignature;
		this.validatePassword = validatePassword;
		this.permissionData = permissionData;
		this.hasPermission = hasPermission;
		this.generateShortId = generateShortId;
		this.sendMail = sendMail;
	}

	async signIn(userInputs) {
		const { email, password } = userInputs;

		const existingUser = await this.repository.findOneUser({
			email: email,
		});

		if (!existingUser)
			throw new this.errorHandler.NotFoundError(
				"User not found with provided email!"
			);

		const validPassword = await this.validatePassword(
			password,
			existingUser.password,
			existingUser.salt
		);
		if (!validPassword)
			throw new this.errorHandler.ValidationError(
				"Password does not match!"
			);

		const token = await this.generateSignature(existingUser);

		return { user: existingUser, token };
	}

	async signUp(userInputs) {
		const { email, password, phone, ...restInputs } = userInputs;

		const existingUser = await this.repository.findOneUser({ email });
		if (existingUser) {
			throw new this.errorHandler.AlreadyExistsError(
				"User with this email is already exists!"
			);
		}

		// create salt
		let salt = await this.generateSalt();

		let userPassword = await this.generatePassword(password, salt);

		const user = await this.repository.createUser({
			...restInputs,
			email,
			password: userPassword,
			phone,
			salt,
		});

		const token = await this.generateSignature(user);
		return { user, token };
	}

	async checkEmail(email) {
		let user = await this.repository.findOneUser({ email });
		if (!user) {
			throw new this.errorHandler.NotFoundError(
				"User not found with provided email!"
			);
		}
		const authCode = await this.generateShortId();
		await this.repository.updateUserById(user._id, {
			forgetPassAuthCode: authCode,
		});
		const token = await this.generateSignature(user);
		const result = await sendForgetPasswordMail(user, authCode, token);
		return result;
	}

	async resetPasswordByAuthCode({ authCode, newPassword }) {
		let user = await this.repository.findOneUser({
			forgetPassAuthCode: authCode,
		});
		if (!user) {
			throw new this.errorHandler.NotFoundError("Invalid request!");
		} else {
			let salt = await this.generateSalt();

			let password = await this.generatePassword(newPassword, salt);
			await this.repository.updateUserById(user._id, {
				password,
				salt,
				forgetPassAuthCode: null,
			});
			return true;
		}
	}

	async createUser(data) {
		// create salt
		let salt = await this.generateSalt();

		let userPassword = await this.generatePassword(data.password, salt);

		const existingUser = await this.repository.createUser({
			...data,
			password: userPassword,
			salt,
		});

		const token = await this.generateSignature(data);
		return { id: existingUser._id, token };
	}

	async updateUserById(id, data) {
		const newUser = await this.repository.updateUserById(id, data);
		return newUser;
	}

	async getProfile(id) {
		let user = await this.repository.findUserById(id);

		if (!user) {
			throw new AuthorizeError("User not available.");
		}

		const permissionString = user.role?.permissionString;

		let permissions = [];
		if (permissionString) {
			for (let p in this.permissionData) {
				if (this.hasPermission(p, permissionString)) {
					permissions.push(p);
				}
			}
		}

		return { ...user, permissions };
	}

	async getAll(params) {
		return await this.repository.findAll(params);
	}

	async findUserById(id) {
		return await this.repository.findUserById(id);
	}

	async deleteUserById(userId) {
		const data = await this.repository.deleteUserById(userId);
		return data;
	}

	getCleanData(data) {
		for (let d in data) {
			if (data[d] === "" || data[d] == null) {
				delete data[d];
			}
		}
		return data;
	}
}

module.exports = UserService;
