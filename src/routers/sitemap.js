// routes/sitemap.js
const express = require("express");
const { SitemapStream, streamToPromise } = require("sitemap");
const { Readable } = require("stream");
const Page = require("../models/StaticPage");

module.exports = async (router) => {
	router.get("/sitemap", async (req, res) => {
		// try {
		const pages = await Page.find({}).sort({ serial: 1 });

		// Create an array of URLs for the sitemap
		const links = [];
		const domain = "https://urelaa.com";

		// Add pages to the sitemap
		pages.forEach((e) => {
			links.push({
				url: `${domain}/${e.slug === "home" ? "" : e.slug}`,
				changeFrequency: "weekly",
				priority: e.slug === "home" ? 1.0 : 0.9,
				lastModified: e.updatedAt ?? e.createdAt,
			});
		});

		// Create a stream to write the sitemap
		// const stream = new SitemapStream({ hostname: 'https://urelaa.com' });

		// res.header('Content-Type', 'application/xml');

		// Pipe the stream to the response
		// const xmlData = await streamToPromise(Readable.from(links).pipe(stream)).then(data =>
		//   data.toString()
		// );

		return res.status(200).send(links);
		// } catch (err) {
		//   res.status(500).json({ error: 'Failed to generate sitemap' });
		// }
	});
};
