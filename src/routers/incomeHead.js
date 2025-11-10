const { IncomeHeadModel } = require("../models");
const autoCrud = require("./auto-crud/auto-crud");
const errorHandler = require("../utils/errors/app-errors");
const { auth, checkPermission } = require("../middlewares");
const { BaseRepository } = require("../repository");
const { getQueryParams } = require("../repository/common");
const { BaseService } = require("../services");

module.exports = async (app) => {
    const incomeHeadService = new BaseService({
        Model: IncomeHeadModel,
        repository: new BaseRepository(IncomeHeadModel),
        errorHandler,
        modelName: "incomeHead",
        sortWhenGetAll: { serial: 1 },
        actions: {
            
        },
    });

    autoCrud(app, {
        path: "incomeHead",
        mode: "CRpSpUD",
        service: incomeHeadService,
        auth,
        checkPermission,
        permissionString: "",
    });
};