const fs = require("fs");
const path = require("path");
const express = require("express");
const multer = require("multer");
const auth = require("../middlewares/auth");

const router = express.Router();

const fileStorage = (fileName) =>
	multer.diskStorage({
		destination: (req, file, cb) => {
			let date = new Date();
			date = "" + date.getMonth() + date.getFullYear();
			const uploadDir = path.join(
				"public",
				"uploads",
				fileName,
				`${date}`
			);
			fs.mkdir(uploadDir, function (e) {
				if (!e || (e && e.code === "EEXIST")) {
					cb(null, uploadDir);
				} else {
					console.log("File creation failed,", e);
				}
			});
		},
		filename: (req, file, cb) => {
			cb(
				null,
				file.fieldname +
					"-" +
					new Date().toISOString().replace(/:/g, "-") +
					path.extname(file.originalname)
			);
		},
	});

const fileFilter = (req, file, cb) => {
	if (
		file.mimetype === "image/png" ||
		file.mimetype === "image/jpg" ||
		file.mimetype === "image/webp" ||
		file.mimetype === "image/jpeg"
	) {
		cb(null, true);
	} else {
		cb(null, false);
	}
};

const pdfFilter = (req, file, cb) => {
	if (file.mimetype === "file/pdf") {
		cb(null, true);
	} else {
		cb(null, false);
	}
};

const videoFileFilter = (req, file, cb) => {
	if (!file.originalname.match(/\.(mp4|MPEG-4|mkv)$/)) {
		return cb(new Error("Please upload a video"));
	}
	cb(undefined, true);
};

const imageUpload = (req, res, fileName) => {
	var upload = multer({
		storage: fileStorage(fileName),
		fileFilter: fileFilter,
	}).single("image");

	upload(req, res, function (err) {
		if (req.fileValidationError) {
			return res.send(req.fileValidationError);
		}

		if (!req.file) {
			return res.status(400).send("Please upload an image.");
		} else if (err instanceof multer.MulterError) {
			return res.send(err);
		} else if (err) {
			return res.send(err);
		}

		return res.status(200).send({ url: req.file.path });
	});
};

const fileUpload = (req, res, fileName) => {
	var upload = multer({ storage: fileStorage(fileName) }).single("file");

	upload(req, res, function (err) {
		if (req.fileValidationError) {
			return res.send(req.fileValidationError);
		}

		if (!req.file) {
			return res.status(400).send("Please upload an image.");
		} else if (err instanceof multer.MulterError) {
			return res.send(err);
		} else if (err) {
			return res.send(err);
		}

		return res.status(200).send({ url: req.file.path });
	});
};

const videoUpload = (req, res, fileName) => {
	var upload = multer({
		storage: fileStorage(fileName),
		fileFilter: fileFilter,
	}).single("video");

	upload(req, res, function (err) {
		if (req.fileValidationError) {
			return res.send(req.fileValidationError);
		}

		if (!req.file) {
			return res.status(400).send("Please upload an video.");
		} else if (err instanceof multer.MulterError) {
			return res.send(err);
		} else if (err) {
			return res.send(err);
		}

		return res.status(200).send({ url: req.file.path });
	});
};

module.exports = (router) => {
	router.post("/upload-image", [auth], (req, res) => {
		imageUpload(req, res, "images");
	});
};
