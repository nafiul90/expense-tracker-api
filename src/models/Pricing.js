const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const PricingSchema = new Schema(
	{
		image: String,
		title: String,
		description: String,
		price: Number,
		paymentTiming: String,
		benefits: [{ title: String }],
		serial: {
			type: Number,
			default: 999,
		},
	},
	{
		timestamps: true,
	}
);
module.exports = mongoose.model("Pricing", PricingSchema);
