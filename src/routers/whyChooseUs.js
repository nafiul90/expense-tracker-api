const { WhyChooseUsModel } = require("../models");
const autoCrud = require("./auto-crud/auto-crud");
const errorHandler = require("../utils/errors/app-errors");
const { auth, checkPermission } = require("../middlewares");
const { BaseRepository } = require("../repository");
const { getQueryParams } = require("../repository/common");
const { BaseService } = require("../services");

module.exports = async (app) => {
	const whyChooseUsService = new BaseService({
		Model: WhyChooseUsModel,
		repository: new BaseRepository(WhyChooseUsModel),
		errorHandler,
		modelName: "whyChooseUs",
		sortWhenGetAll: { serial: 1 },
		actions: {},
	});

	autoCrud(app, {
		path: "whyChooseUs",
		mode: "CRpSpUD",
		service: whyChooseUsService,
		auth,
		checkPermission,
		permissionString: "",
	});
};
