const express = require('express');
const router = express.Router();
const userController = require("../controllers/user.controller")

router.put("/loginUser", userController.loginUser)
router.post("/createUser", userController.createUser)

module.exports = router;
