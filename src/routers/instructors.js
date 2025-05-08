const { InstructorsModel } = require("../models");
const autoCrud = require("./auto-crud/auto-crud");
const errorHandler = require("../utils/errors/app-errors");
const { auth, checkPermission } = require("../middlewares");
const { BaseRepository } = require("../repository");
const { getQueryParams } = require("../repository/common");
const { BaseService } = require("../services");

module.exports = async (app) => {
	const instructorsService = new BaseService({
		Model: InstructorsModel,
		repository: new BaseRepository(InstructorsModel),
		errorHandler,
		modelName: "instructors",
		sortWhenGetAll: { serial: 1 },
		actions: {},
	});

	autoCrud(app, {
		path: "instructors",
		mode: "CRpSpUD",
		service: instructorsService,
		auth,
		checkPermission,
		permissionString: "",
	});
};
