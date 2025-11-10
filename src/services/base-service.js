const { BaseRepository } = require("../repository");
const { getQueryParams } = require("../repository/common");

class BaseService {
    constructor({
        Model,
        errorHandler,
        modelName,
        actions,
        populateWhenGetAll,
        populateWhenFindById,
        populateWhenFindOne,
        sortWhenGetAll,
    }) {
        this.repository = new BaseRepository(Model);
        this.Model = Model;
        this.errorHandler = errorHandler;
        this.modelName = modelName;
        this.actions = actions;
        this.populateWhenGetAll = populateWhenGetAll;
        this.populateWhenFindById = populateWhenFindById;
        this.populateWhenFindOne = populateWhenFindOne;
        this.sortWhenGetAll = sortWhenGetAll;
    }

    async getAll(req, extra) {
        let { query } = req;
        if (this.actions?.getAll) {
            query = await this.actions?.getAll(req);
        } else {
            query = getQueryParams(query);
        }
        // console.log("Sort -> ", this.sortWhenGetAll)
        const result = await this.repository.findAll(query, {
            populate: this.populateWhenGetAll ?? extra?.populate,
            sort: this.sortWhenGetAll ?? extra?.sort,
        });
        const additional = this.actions?.getAllAdditional
            ? await this.actions?.getAllAdditional(req)
            : {};
        return { ...result, ...additional };
    }

    async create(req) {
        let { body } = req;
        if (this.actions?.create) {
            body = await this.actions?.create(req);
        }

        body = this.getCleanData(body);
        if (this.Model.validate) {
            const { error } = this.Model.validate(body);
            if (error) {
                throw new this.errorHandler.ValidationError(error.message);
            }
        }

        const checkExists = await this.actions?.checkAlreadyExistsBeforeCreate;
        if (checkExists) {
            const alreadyExists = await this.repository.findOne({
                [checkExists.key]: checkExists.value,
            });
            if (alreadyExists) {
                throw new this.errorHandler.AlreadyExistsError(
                    `${this.modelName} with this ${checkExists.key} is already exists.`,
                );
            }
        }

        return await this.repository.create(body);
    }

    async updateById(id, req) {
        let data = req.body;
        if (this.actions?.update) {
            data = await this.actions.update(req);
        }

        // data = this.getCleanData(data);
        if (this.Model.validate) {
            const { error } = this.Model.validate(data);
            if (error) {
                throw new this.errorHandler.ValidationError(error.message);
            }
        }

        return await this.repository.updateById(id, data);
    }

    async findById(id, req) {
        let data = await this.repository.findById(id, {
            populate: this.populateWhenFindById,
        });
        if (!data) {
            throw new this.errorHandler.NotFoundError(
                `${this.modelName} not found by this id.`,
            );
        }

        if (this.actions?.findById) {
            data = await this.actions.findById(data, req);
        }

        return data;
    }

    async findOne(query, req) {
        let data = await this.repository.findOne(query, {
            populate: this.populateWhenFindOne,
        });

        if (this.actions?.findOne) {
            data = await this.actions.findOne(req);
        }

        return data;
    }

    async deleteById(id, req) {
        let data = await this.repository.deleteById(id);

        if (this.actions?.deleteById) {
            data = await this.actions.deleteById(req);
        }

        return data;
    }

    getCleanData(data) {
        for (let d in data) {
            if (data[d] === "" || data[d] == null) {
                delete data[d];
            }
        }
        return data;
    }
}

module.exports = BaseService;
