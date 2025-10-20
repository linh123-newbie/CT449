const mongoose = require('mongoose')

const BookScheme = mongoose.Schema({
   id: {
      type: String,
      // required: true,
      default: ''
   },
   name: {
      type: String,
      required: true,
      default: ''
   },
   price: {
      type: Number,
      required: true,
      default: 0
   },
   image: {
      type: String,
      required: true,
      default: ''
   },
   kind: [
      {
         type: mongoose.Schema.Types.ObjectId,
         required: true,
         ref: "kind"
      }
   ],
   total_books: {
      type: Number,
      required: true,
      default: 0
   },
   publish_year: {
      type: Number,
      required: true,
      default: 0
   },
   publisher_id: {
      type: mongoose.Schema.Types.ObjectId,
      // required: true,
      ref: "publisher"
   },
   author: [
      {
         type: String,
         require: true,
         default: ''
      },
   ]
},
   {
      timestamp: true,
      versionKey: false
   })
const Book = mongoose.model("book", BookScheme, "books")
module.exports = Book