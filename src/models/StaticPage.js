const mongoose = require("mongoose");

const Schema = mongoose.Schema;

const StaticPageSchema = new Schema(
	{
		slug: String,
		pageName: String,
		pageImage: String,
		title: String,
		description: String,
		caption: String,
		content: String,
		metaTitle: String,
		metaDescription: String,
		ogImage: String,
		twitterCard: String,
		schema: String,
		others: Object,
		serial: {
			type: Number,
			default: 999,
		},
		createdBy: {
			type: mongoose.Schema.Types.ObjectId,
			ref: "User",
		},
		updatedBy: {
			type: mongoose.Schema.Types.ObjectId,
			ref: "User",
		},
	},
	{
		timestamps: true,
	}
);

module.exports = mongoose.model("StaticPage", StaticPageSchema);
