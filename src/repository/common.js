const { isValidObjectId } = require("mongoose");
const { getCleanData } = require("../utils");

exports.getQueryParams = (query) => {
	if (query == null) return {};

	query = getCleanData(query);
	for (let q in query) {
		if (
			q != "invoice" &&
			(isNaN(query[q]) || q == "phone" || q == "refNo") &&
			query[q] != "true" &&
			query[q] != "false" &&
			!isValidObjectId(query[q])
		) {
			query[q] = { $regex: `.*${query[q]}.*`, $options: "i" };
		} else if (query[q] == "true") {
			query[q] = true;
		} else if (query[q] == "false") {
			query[q] = { $ne: true };
		}
	}

	return query;
};

exports.findDataWithCount = async (Model, { params, populate, sort }) => {
	const page = params?.page && params?.page > 0 ? params?.page - 1 : 0;
	const size = params?.size && params?.size > 0 ? params?.size : 10;

	params && delete params.page;
	params && delete params.size;

	const totalElements = await Model.countDocuments(params);
	const content = await Model.find(params)
		.sort(sort)
		.skip(page * size)
		.limit(size)
		.populate(populate);
	return {
		content,
		totalElements,
	};
};
