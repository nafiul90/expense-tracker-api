const { TeamMemberModel } = require("../models");
const autoCrud = require("./auto-crud/auto-crud");
const errorHandler = require("../utils/errors/app-errors");
const { auth, checkPermission } = require("../middlewares");
const { BaseRepository } = require("../repository");
const { getQueryParams } = require("../repository/common");
const { TeamMemberService } = require("../services");

module.exports = async (app) => {
	const teamMemberService = new TeamMemberService({
		repository: new BaseRepository(TeamMemberModel),
		errorHandler,
		modelName: "TeamMember",
		sortWhenGetAll: { serial: 1 },
		actions: {
			create: (req) => {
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
		path: "teamMember",
		mode: "CRpSpUD",
		service: teamMemberService,
		auth,
		checkPermission,
		permissionString: "",
	});
};
