const express = require('express')
const router = express.Router()
const borrowController = require("../controllers/borrow_book.controller")


router.get("/getCensorBook", borrowController.getCensorBook)
router.post("/createBorrowBook", borrowController.createBorrowBook)
router.get("/getBorrowBook", borrowController.getBorrowBook)
router.get("/getTotalLength", borrowController.getTotalLength)
router.put("/updateCensorBook", borrowController.updateCensorBook)
router.put("/updateAcceptBorrowBook", borrowController.updateAcceptBorrowBook)
router.get("/getAcceptBorrowBook", borrowController.getAcceptBorrowBook)
router.get("/getBorrowBookByReader", borrowController.getBorrowBookByReader)
router.get("/getBorrowBookUser", borrowController.getBorrowBookUser)
router.delete("/deleteBorrowBook", borrowController.deleteBorrowBookById)

module.exports = router;