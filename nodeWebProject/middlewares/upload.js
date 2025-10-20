const multer = require("multer");

// Lưu file tạm trong RAM
const storage = multer.memoryStorage();
const upload = multer({ storage });

module.exports = upload;
