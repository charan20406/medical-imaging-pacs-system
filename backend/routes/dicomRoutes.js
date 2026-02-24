const express = require("express");
const router = express.Router();
const upload = require("../services/uploadMiddleware");
const dicomController = require("../controllers/dicomController");

router.post("/upload", upload.single("dicomFile"), dicomController.uploadDicom);
router.get("/study/:studyId", dicomController.getStudyByStudyId);

module.exports = router;    