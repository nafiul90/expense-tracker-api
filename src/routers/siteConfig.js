const { SiteConfigModel } = require("../models");
const autoCrud = require("./auto-crud/auto-crud");
const errorHandler = require("../utils/errors/app-errors");
const { auth, checkPermission } = require("../middlewares");
const { BaseRepository } = require("../repository");
const { getQueryParams } = require("../repository/common");
const { BaseService, SiteConfigService } = require("../services");

module.exports = async (app) => {
	const siteConfigService = new SiteConfigService({
		Model: SiteConfigModel,
		repository: new BaseRepository(SiteConfigModel),
		errorHandler,
		modelName: "SiteConfig",
		sortWhenGetAll: { createdAt: -1 },
		actions: {
			create: async (req) => {
				const isExists = await siteConfigService.checkAlreadyExists();
				if (isExists) {
					throw new errorHandler.AlreadyExistsError(
						"Site Config already exists."
					);
				}
				req.body.createdBy = req.user._id;
				return req.body;
			},
			getAll: (req) => {
				let query = getQueryParams(req.query);
				return { ...query };
			},
		},
	});

	autoCrud(app, {
		path: "site-config",
		mode: "CRpSpUD",
		service: siteConfigService,
		auth,
		checkPermission,
		permissionString: "",
	});
};
