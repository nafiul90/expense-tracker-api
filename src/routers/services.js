const { ServicesModel } = require("../models");
const autoCrud = require("./auto-crud/auto-crud");
const errorHandler = require("../utils/errors/app-errors");
const { auth, checkPermission } = require("../middlewares");
const { BaseRepository } = require("../repository");
const { getQueryParams } = require("../repository/common");
const { BaseService } = require("../services");

module.exports = async (app) => {
	const servicesService = new BaseService({
		Model: ServicesModel,
		repository: new BaseRepository(ServicesModel),
		errorHandler,
		modelName: "services",
		sortWhenGetAll: { serial: 1 },
		actions: {},
	});

	autoCrud(app, {
		path: "services",
		mode: "CRpSpUD",
		service: servicesService,
		auth,
		checkPermission,
		permissionString: "",
	});
};
