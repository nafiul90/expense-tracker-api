const mongoose = require("mongoose");

const Schema = mongoose.Schema;

const SiteConfigSchema = new Schema(
	{
		siteTitle: String,
		siteVersion: String,
		description: String,
		loginPageImage: String,
		headerLogo: String,
		footerLogo: String,
		favicon: String,
		phoneNo: String,
		email: String,
		address: String,
		facebookLink: String,
		messengerLink: String,
		whatsappLink: String,
		telegramLink: String,
		instagramLink: String,
		youtubeLink: String,
		xLink: String,
		linkedinLink: String,
		playStoreLink: String,
		appStoreLink: String,
		others: Object,
		createdBy: {
			type: mongoose.Schema.Types.ObjectId,
			ref: "User",
		},
	},
	{
		timestamps: true,
	}
);

module.exports = mongoose.model("SiteConfig", SiteConfigSchema);
