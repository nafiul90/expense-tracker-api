const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const InstructorsSchema = new Schema(
	{
		image: String,
		name: String,
		designation: String,
		facebookLink: String,
		whatsappLink: String,
		instagramLink: String,
		youtubeLink: String,
		xLink: String,
		linkedinLink: String,
		serial: {
			type: Number,
			default: 999,
		},
	},
	{
		timestamps: true,
	}
);
module.exports = mongoose.model("Instructors", InstructorsSchema);
