const mongoose = require('mongoose')

const BorrowBookScheme = mongoose.Schema({
   reader_id: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: "reader"
   },
   book_id: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'book'
   },
   employee_id: {
      type: mongoose.Schema.Types.ObjectId,
      // required: true,
      ref: 'employee'
   },
   borrow_date: {
      type: String,
      // required: true,
      default: ''
   },
   return_date: {
      type: String,
      // required: true,
      default: null
   },
   request_at: {
      type: String,
      // required: true,
      default: null
   },
   hold_date: {
      type: String,
      // required: true,
      default: null
   },
   state: {
      type: String,
      // required: true,
      default: null
   },
   fine: {
      type: Number,
      // required: true,
      default: 0
   },
  
},
   {
      timestamp: true,
      versionKey: false
   })
const BorrowBook = mongoose.model("borrow_book", BorrowBookScheme, "borrow_books")
module.exports = BorrowBook