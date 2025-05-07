const mongoose = require("mongoose");

const Schema = mongoose.Schema;

const contactMessageSchema = new Schema(
	{
		email: String,
		phoneNo: String,
		address: String,
		city: String,
		message: String,
		fullName: String,
	},
	{
		timestamps: true,
	}
);

module.exports = mongoose.model("ContactMessage", contactMessageSchema);
