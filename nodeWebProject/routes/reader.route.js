const express = require('express')
const router = express.Router()
const readerController = require("../controllers/reader.controller")
router.get("/getReaders", readerController.getReader)
router.get("/getReaderById", readerController.getReaderById)
router.delete("/deleteReader", readerController.deleteReaderById)
router.post("/createReader", readerController.createReader)
router.put("/updateReader", readerController.updateReaderById)

module.exports = router;

