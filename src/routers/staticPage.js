const { StaticPageModel } = require("../models");
const autoCrud = require("./auto-crud/auto-crud");
const errorHandler = require("../utils/errors/app-errors");
const { auth, checkPermission } = require("../middlewares");
const { BaseRepository } = require("../repository");
const { getQueryParams } = require("../repository/common");
const { BaseService } = require("../services");

module.exports = async (app) => {
	const staticPageService = new BaseService({
		Model: StaticPageModel,
		repository: new BaseRepository(StaticPageModel),
		errorHandler,
		modelName: "StaticPage",
		sortWhenGetAll: { createdAt: -1 },
		actions: {
			create: (req) => {
				req.body.createdBy = req.user._id;
				return req.body;
			},
			update: (req) => {
				req.body.updatedBy = req.user._id;
				return req.body;
			},
			getAll: (req) => {
				let query = getQueryParams(req.query);
				return { ...query };
			},
		},
	});

	autoCrud(app, {
		path: "static-page",
		mode: "CRpSpUD",
		service: staticPageService,
		auth,
		checkPermission,
		permissionString: "",
	});
};
