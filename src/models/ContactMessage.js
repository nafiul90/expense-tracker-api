const mongoose = require("mongoose");

const Schema = mongoose.Schema;

const contactMessageSchema = new Schema(
	{
		fullName: String,
		email: String,
		phoneNo: String,
		address: String,
		subject: String,
		message: String,
	},
	{
		timestamps: true,
	}
);

module.exports = mongoose.model("ContactMessage", contactMessageSchema);
