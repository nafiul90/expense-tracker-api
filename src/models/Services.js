const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const ServicesSchema = new Schema(
	{
		backgroundImage: String,
		icon: String,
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
module.exports = mongoose.model("Services", ServicesSchema);
