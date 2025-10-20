const express = require('express')
const router = express.Router()
const bookController = require("../controllers/book.controller")
const upload = require("../middlewares/upload");


router.get("/getBooks", bookController.getBook)
router.post("/createBook", upload.single("image"), bookController.createBook)
router.delete("/deleteBook", bookController.deleteBookById)
router.put("/updateBookById", upload.single("image"), bookController.updateBookById)

router.get("/getBooksUser", bookController.getBookUser)
router.get("/getDetailBookUser", bookController.getDetailBook)
router.get("/getRelatedBook", bookController.getRelatedBook)

module.exports = router;