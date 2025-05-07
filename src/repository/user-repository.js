const { UserModel } = require("../models");
const { findDataWithCount } = require("./common");

class UserRepository {
	async createUser(data) {
		const user = new UserModel(data);

		const userResult = await user.save();
		return userResult;
	}

	async updateUserById(id, data) {
		const userResult = await UserModel.findByIdAndUpdate(
			id,
			{ $set: data },
			{ new: true }
		);
		return userResult;
	}

	async findOneUser(query, extra) {
		const existingUser = await UserModel.findOne(query).populate(
			extra?.populate
		);
		return existingUser?._doc;
	}

	async findUserById(id, extra) {
		const existingUser = await UserModel.findById(id).populate(
			extra?.populate
		);
		return existingUser?._doc;
	}

	async deleteUserById(id) {
		const deletedUser = await UserModel.findByIdAndDelete(id);
		return deletedUser;
	}

	async findAll(params, extra) {
		return findDataWithCount(UserModel, {
			params,
			populate: extra?.populate,
		});
	}
}

module.exports = UserRepository;
