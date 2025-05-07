const { ContactMessageModel } = require("../models");
const autoCrud = require("./auto-crud/auto-crud");
const errorHandler = require("../utils/errors/app-errors");
const { auth, checkPermission } = require("../middlewares");
const { BaseRepository } = require("../repository");
const { getQueryParams } = require("../repository/common");
const { BaseService } = require("../services");

module.exports = async (app) => {
	const contactMessageService = new BaseService({
		Model: ContactMessageModel,
		repository: new BaseRepository(ContactMessageModel),
		errorHandler,
		modelName: "ContactMessage",
		sortWhenGetAll: { createdAt: -1 },
		actions: {
			create: (req) => {
				return req.body;
			},
			getAll: (req) => {
				let query = getQueryParams(req.query);
				return { ...query };
			},
		},
	});

	autoCrud(app, {
		path: "contact-message",
		mode: "CpRD",
		service: contactMessageService,
		auth,
		checkPermission,
		permissionString: "",
	});
};
