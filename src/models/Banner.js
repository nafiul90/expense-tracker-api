const mongoose = require("mongoose");

const Schema = mongoose.Schema;

const BannerSchema = new Schema(
	{
		image: {
			type: String,
			required: "Image uri is missing",
		},
		title: {
			type: String,
		},
		caption: {
			type: String,
		},
		description: {
			type: String,
		},
		serial: {
			type: Number,
			default: 999,
		},
		isButton: {
			type: Boolean,
			default: false,
		},
		buttonText: {
			type: String,
			required: function () {
				if (this.isButton) return "Text of the button is required";
				return this.isButton;
			},
		},
		buttonLink: {
			type: String,
			required: function () {
				if (this.isButton)
					return "Uri of the banner's button is required";
				return this.isButton;
			},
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

module.exports = mongoose.model("Banner", BannerSchema);
