const mongoose = require('mongoose')

const PublisherScheme = mongoose.Schema({
    name: {
        type: String,
        required: true,
        default: ''
    },
    address: {
        type: String,
        required: true,
        default: ''
    }
}, {
    timestamp: true,
    versionKey: false
}
)

const Publisher = mongoose.model("publisher", PublisherScheme, "publishers")
module.exports = Publisher