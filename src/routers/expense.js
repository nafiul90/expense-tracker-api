const { ExpenseModel } = require("../models");
const autoCrud = require("./auto-crud/auto-crud");
const errorHandler = require("../utils/errors/app-errors");
const { auth, checkPermission } = require("../middlewares");
const { BaseRepository } = require("../repository");
const { getQueryParams } = require("../repository/common");
const { BaseService } = require("../services");
const { startOfDay, endOfDay } = require("date-fns");
const Expense = require("../models/Expense");

module.exports = async (app) => {
    const expenseService = new BaseService({
        Model: ExpenseModel,
        repository: new BaseRepository(ExpenseModel),
        errorHandler,
        modelName: "expense",
        sortWhenGetAll: { date: -1 },
        populateWhenGetAll: "head expenseBy",
        actions: {
            create: (req) => {
                req.body.expenseBy = req.user._id;
                return req.body;
            },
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
                let summary = await Expense.aggregate([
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
        path: "expense",
        mode: "CRpSpUD",
        service: expenseService,
        auth,
        checkPermission,
        permissionString: "",
    });
};
