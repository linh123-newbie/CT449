const express = require('express')
const router = express.Router()
const kindController = require("../controllers/kind.controller")
router.get("/getKinds", kindController.getKind)

module.exports = router;