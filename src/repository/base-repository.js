const { findDataWithCount } = require("./common");

class BaseRepository {
	constructor(Model) {
		this.Model = Model;
	}

	async create(data) {
		const schema = this.Model(data);
		return await schema.save();
	}

	async findAll(params, extra) {
		let data = findDataWithCount(this.Model, {
			params,
			populate: extra?.populate,
			sort: extra?.sort,
		});
		return data;
	}

	async findById(id, extra) {
		return this.Model.findById(id).populate(extra?.populate);
	}

	async findOne(query, extra) {
		return this.Model.findOne(query).populate(extra?.populate);
	}

	async updateById(_id, data) {
		return await this.Model.findByIdAndUpdate(
			_id,
			{
				$set: data,
			},
			{ new: true }
		);
	}

	async deleteById(_id) {
		return await this.Model.findByIdAndDelete(_id);
	}
}

module.exports = BaseRepository;
