const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const WhyChooseUsSchema = new Schema(
	{
		image: String,
		title: String,
		description: String,
		serial: {
			type: Number,
			default: 999,
		},
	},
	{
		timestamps: true,
	}
);
module.exports = mongoose.model("WhyChooseUs", WhyChooseUsSchema);
