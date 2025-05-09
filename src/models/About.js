const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const AboutSchema = new Schema(
	{
		image: String,
		title: String,
		caption: String,
		description: String,
		information: [{ title: String, description: String }],
	},
	{
		timestamps: true,
	}
);
module.exports = mongoose.model("About", AboutSchema);
