const mongoose = require('mongoose')

const ReaderScheme = mongoose.Schema({
   id: {
      type: String,
      // required: true,
      default: ''
   },
   last_name: {
      type: String,
      required: true,
      default: ''
   },
   first_name: {
      type: String,
      required: true,
      default: ''
   },
   birth_date: {
      type: String,
      required: true,
      default: ''
   },
   gender: {
      type: String,
      required: true,
      default: ''
   },
   address: {
      type: String,
      // required: true,
      default: ''
   },
   phone: {
      type: String,
      required: true,
      default: ''
   },
   
   
},
   {
      timestamp: true,
      versionKey: false
   })
const Reader = mongoose.model("reader", ReaderScheme, "readers")
module.exports = Reader