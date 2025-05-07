const { PricingModel } = require("../models");
const autoCrud = require("./auto-crud/auto-crud");
const errorHandler = require("../utils/errors/app-errors");
const { auth, checkPermission } = require("../middlewares");
const { BaseRepository } = require("../repository");
const { getQueryParams } = require("../repository/common");
const { BaseService } = require("../services");

module.exports = async (app) => {
	const pricingService = new BaseService({
		Model: PricingModel,
		repository: new BaseRepository(PricingModel),
		errorHandler,
		modelName: "pricing",
		sortWhenGetAll: { serial: 1 },
		actions: {},
	});

	autoCrud(app, {
		path: "pricing",
		mode: "CRpSpUD",
		service: pricingService,
		auth,
		checkPermission,
		permissionString: "",
	});
};
