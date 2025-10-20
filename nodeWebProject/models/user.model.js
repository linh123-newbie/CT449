const mongoose = require('mongoose')

const UserScheme = mongoose.Schema({
    username: {
        type: String,
        required: true,
        default: ''
    },
    password: {
        type: String,
        required: true,
        default: ''
    },
    reader_id: {
          type: mongoose.Schema.Types.ObjectId,
          required: true,
          ref: "reader"
       },
    

}, {
    timestamp: true,
    versionKey: false
}
)

const User = mongoose.model("user", UserScheme, "users")
module.exports = User