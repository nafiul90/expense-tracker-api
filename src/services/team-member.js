const BaseService = require("./base-service");

class TeamMemberService extends BaseService {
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
}

module.exports = TeamMemberService;
