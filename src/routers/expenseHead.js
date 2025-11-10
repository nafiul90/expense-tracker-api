const { ExpenseHeadModel } = require("../models");
const autoCrud = require("./auto-crud/auto-crud");
const errorHandler = require("../utils/errors/app-errors");
const { auth, checkPermission } = require("../middlewares");
const { BaseRepository } = require("../repository");
const { getQueryParams } = require("../repository/common");
const { BaseService } = require("../services");

module.exports = async (app) => {
    const expenseHeadService = new BaseService({
        Model: ExpenseHeadModel,
        repository: new BaseRepository(ExpenseHeadModel),
        errorHandler,
        modelName: "expenseHead",
        sortWhenGetAll: { serial: 1 },
        actions: {
            create: (req) => {
                req.body.createdBy = req.user._id;
                return req.body;
            },
        },
    });

    autoCrud(app, {
        path: "expenseHead",
        mode: "CRpSpUD",
        service: expenseHeadService,
        auth,
        checkPermission,
        permissionString: "",
    });
};
