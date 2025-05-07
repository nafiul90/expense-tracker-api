const { BannerModel } = require("../models");
const autoCrud = require("./auto-crud/auto-crud");
const errorHandler = require("../utils/errors/app-errors");
const { auth, checkPermission } = require("../middlewares");
const { BaseRepository } = require("../repository");
const { getQueryParams } = require("../repository/common");
const { BaseService } = require("../services");

module.exports = async (app) => {
	const bannerService = new BaseService({
		Model: BannerModel,
		repository: new BaseRepository(BannerModel),
		errorHandler,
		modelName: "Banner",
		sortWhenGetAll: { serial: 1 },
		actions: {
			create: (req) => {
				// console.log(req.body);
				req.body.createdBy = req.user._id;
				return req.body;
			},
			getAll: (req) => {
				let query = getQueryParams(req.query);
				return { ...query };
			},
			updateById: (id, req) => {
				req.body.createdBy = id;
				return req.body;
			},
		},
	});

	autoCrud(app, {
		path: "banners",
		mode: "CRpSpUD",
		service: bannerService,
		auth,
		checkPermission,
		permissionString: "",
	});
};
