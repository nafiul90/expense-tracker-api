const { GroupModel } = require("../models");
const autoCrud = require("./auto-crud/auto-crud");
const errorHandler = require("../utils/errors/app-errors");
const { auth, checkPermission } = require("../middlewares");
const { BaseRepository } = require("../repository");
const { getQueryParams } = require("../repository/common");
const { BaseService } = require("../services");

module.exports = async (app) => {
    const groupService = new BaseService({
        Model: GroupModel,
        repository: new BaseRepository(GroupModel),
        errorHandler,
        modelName: "group",
        sortWhenGetAll: { serial: 1 },
        actions: {
            create: (req) => {
                req.body.user = req.user._id;
                return req.body;
            },
        },
    });

    autoCrud(app, {
        path: "group",
        mode: "CRpSpUD",
        service: groupService,
        auth,
        checkPermission,
        permissionString: "",
    });
};
