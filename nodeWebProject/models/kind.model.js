const mongoose = require('mongoose')

const KindScheme = mongoose.Schema({

    name: {
        type: String,
        required: true,
        default: ''
    }
}, {
    timestamp: true,
    versionKey: false
}
)

const Kind = mongoose.model("kind", KindScheme, "kinds")
module.exports = Kind