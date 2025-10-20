const Book = require('../models/book.model')
const Employee = require('../models/employee.model')
const Reader = require('../models/reader.model')

exports.getTotalLength = async (req, res)=>{
  try {
    const employee = await Employee.find({})
    const reader = await Reader.find({})
    const book = await Book.find({})
    res.status(200).json({
        employee: employee.length,
        reader: reader.length,
        book: book.length
    })
  } catch (error) {
    res.status(500).json({error: error.message})
  }
}