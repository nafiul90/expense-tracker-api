const express = require("express");
const { user } = require("./routers");
const path = require("path");
const imageUploader = require("./routers/imageUploader");
const sitemap = require("./routers/sitemap");
const siteConfig = require("./routers/siteConfig");
const staticPage = require("./routers/staticPage");
const contactMessage = require("./routers/contactMessage");
const banner = require("./routers/banner");
const whyChooseUs = require("./routers/whyChooseUs");
const services = require("./routers/services");
const pricing = require("./routers/pricing");
const instructors = require("./routers/instructors");

const about = require("./routers/about");

const group = require("./routers/group");

const income = require("./routers/income");


const expense = require("./routers/expense");

const incomeHead = require("./routers/incomeHead");

const expenseHead = require("./routers/expenseHead");

//IMPORT MODULES AREA







module.exports = (app) => {
	app.use(express.json());
	app.use("/files", express.static(path.join(__dirname, "../")));

	//api
	user(app);
	imageUploader(app);
	siteConfig(app);
	staticPage(app);
	banner(app);
	sitemap(app);
	contactMessage(app);
	whyChooseUs(app);
	services(app);
	pricing(app);
	instructors(app);
	about(app);

	    group(app);

    income(app);


    expense(app);

    incomeHead(app);

    expenseHead(app);

//INCLUDE ROUTES AREA







	app.get("/", (req, res) => res.status(200).send("Welcome to yoga api."));
	// error handling
};
