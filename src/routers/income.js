const { IncomeModel } = require("../models");
const autoCrud = require("./auto-crud/auto-crud");
const errorHandler = require("../utils/errors/app-errors");
const { auth, checkPermission } = require("../middlewares");
const { BaseRepository } = require("../repository");
const { getQueryParams } = require("../repository/common");
const { BaseService } = require("../services");
const { startOfDay, endOfDay } = require("date-fns");
const Income = require("../models/Income");

module.exports = async (app) => {
    const incomeService = new BaseService({
        Model: IncomeModel,
        repository: new BaseRepository(IncomeModel),
        errorHandler,
        modelName: "income",
        sortWhenGetAll: { date: -1 },
        populateWhenGetAll: "head",
        actions: {
            getAll: (req) => {
                const from = req.query.from;
                const to = req.query.to;
                const query = { ...req.query };

                delete query.from;
                delete query.to;
                let searchQuery = getQueryParams(query);
                if (from || to) {
                    searchQuery.date = {
                        $gte: startOfDay(
                            from
                                ? Date.parse(from)
                                : Date.parse("01 Jan 1970 00:00:00 GMT"),
                        ),
                        $lte: endOfDay(
                            to
                                ? Date.parse(to)
                                : Date.parse("01 Jan 3000 00:00:00 GMT"),
                        ),
                    };
                }
                return searchQuery;
            },
            getAllAdditional: async (req) => {
                const from = req.query.from;
                const to = req.query.to;

                delete req.query.from;
                delete req.query.to;
                let searchQuery = getQueryParams(req.query);
                if (from || to) {
                    searchQuery.date = {
                        $gte: startOfDay(
                            from
                                ? Date.parse(from)
                                : Date.parse("01 Jan 1970 00:00:00 GMT"),
                        ),
                        $lte: endOfDay(
                            to
                                ? Date.parse(to)
                                : Date.parse("01 Jan 3000 00:00:00 GMT"),
                        ),
                    };
                }
                // console.log("Search query -> ", searchQuery);
                let summary = await Income.aggregate([
                    {
                        $match: searchQuery,
                    },
                    {
                        $group: {
                            _id: null,
                            totalAmount: { $sum: "$amount" },
                        },
                    },
                    {
                        $project: {
                            _id: 0,
                            totalAmount: 1,
                        },
                    },
                ]);
                console.log("Summaary", summary);
                summary = summary && summary.length > 0 ? summary[0] : null;
                return { summary };
            },
        },
    });

    autoCrud(app, {
        path: "income",
        mode: "CRpSpUD",
        service: incomeService,
        auth,
        checkPermission,
        permissionString: "",
    });
};
