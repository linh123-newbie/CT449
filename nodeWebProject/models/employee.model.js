const mongoose = require('mongoose')

const EmployeeScheme = mongoose.Schema({
    name: {
        type: String,
        required: true,
        default: ''
    },
    role: {
        type: String,
        required: true,
        default: ''
    },
    address: {
        type: String,
        required: true,
        default: ''
    },
    phone: {
        type: String,
        required: true,
        default: ''
    },
    id: {
        type: String,
        // required: true,
        default: ''
    },
    password: {
        type: String,
        required: true,
        default: ''
    },

}, {
    timestamp: true,
    versionKey: false
}
)

const Employee = mongoose.model("employee", EmployeeScheme, "employees")
module.exports = Employee