const { AboutModel } = require("../models");
const autoCrud = require("./auto-crud/auto-crud");
const errorHandler = require("../utils/errors/app-errors");
const { auth, checkPermission } = require("../middlewares");
const { BaseRepository } = require("../repository");
const { getQueryParams } = require("../repository/common");
const { BaseService } = require("../services");

module.exports = async (app) => {
	const aboutService = new BaseService({
		Model: AboutModel,
		repository: new BaseRepository(AboutModel),
		errorHandler,
		modelName: "about",
		sortWhenGetAll: { serial: 1 },
		actions: {},
	});

	autoCrud(app, {
		path: "about",
		mode: "CRpSpUD",
		service: aboutService,
		auth,
		checkPermission,
		permissionString: "",
	});
};
