const BaseService = require("./base-service");

class SiteConfigService extends BaseService {
	constructor({ repository, Model, errorHandler, ...params }) {
		super({
			Model: Model ?? repository.Model,
			errorHandler,
			...params,
		});
		this.repository = repository;
		this.Model = Model ?? repository.Model;
		this.errorHandler = errorHandler;
	}

	async checkAlreadyExists() {
		const data = await this.repository.findAll();
		return data.totalElements > 0;
	}
}

module.exports = SiteConfigService;
