const mongoose = require("mongoose");

const Schema = mongoose.Schema;

const TeamMember = new Schema(
	{
		slug: String,
		image: String,
		name: String,
		postTitle: String,
		about: String,
		description: String,
		content: String,
		metaTitle: String,
		metaDescription: String,
		schema: String,
		ogImage: String,
		twitterCard: String,
		serial: {
			type: Number,
			default: 999,
		},
		createdBy: {
			type: mongoose.Schema.Types.ObjectId,
			ref: "User",
		},
	},
	{
		timestamps: true,
	}
);

module.exports = mongoose.model("TeamMember", TeamMember);
