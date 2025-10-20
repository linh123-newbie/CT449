const BorrowBook = require('../models/borrow_book.model');
const { default: mongoose } = require('mongoose');
const User = require('../models/user.model');
const Book = require('../models/book.model');
const Reader = require('../models/reader.model');

exports.getCensorBook = async (req, res) => {
  try {
    const books = await BorrowBook.aggregate([
      {
        $match: { state: { $in: ["Chờ duyệt", "Chờ nhận sách"] } }
      },
      // join reader
      {
        $lookup: {
          from: "readers",
          localField: "reader_id",
          foreignField: "_id",
          as: "reader"
        }
      },
      { $unwind: "$reader" },

      // join book
      {
        $lookup: {
          from: "books",
          localField: "book_id",
          foreignField: "_id",
          as: "book"
        }
      },
      { $unwind: "$book" },

      {
        $lookup: {
          from: "borrow_books",
          localField: "book_id",        // MASACH = code
          foreignField: "book_id",    // cột MASACH trong borrow_books
          as: "borrow_records"
        }
      },

      // tính số sách chưa trả
      {
        $addFields: {
          borrowed_count: {
            $size: {
              $filter: {
                input: "$borrow_records",
                as: "record",
                cond: {
                  $or: [
                    {
                      $eq: ["$$record.state", "Đang mượn"]
                    },
                    {
                      $and: [
                        { $eq: ["$$record.state", "Chờ nhận sách"] },
                        { $lte: ["$$NOW", { $toDate: "$$record.hold_date" }] }
                      ]
                    }

                  ]
                }
              }
            }
          },
          state: {
            $cond: [
              {
                $and: [
                  { $eq: ["$state", "Chờ nhận sách"] },
                  { $lt: [{ $toDate: "$hold_date" }, "$$NOW"] }
                ]
              },
              "Quá hạn giữ",
              "$state"
            ]
          }
        }
      },



      // chọn field cần hiển thị
      {
        $project: {
          _id: 1,
          state: 1,
          request_at: 1,
          hold_date: 1,
          borrowed_count: 1,
          "reader._id": 1,
          "reader.id": 1,
          "reader.last_name": 1,
          "reader.first_name": 1,
          "book._id": 1,
          "book.id": 1,
          "book.name": 1,
          "book.total_books": 1,
          "employee._id": 1,

        }
      }
    ]);

    res.status(200).json(books);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


exports.getBorrowBook = async (req, res) => {
  try {
    const books = await BorrowBook.aggregate([
      {
        $match: { state: { $nin: ["Chờ duyệt", "Chờ nhận sách"] } }
      },
      // join reader
      {
        $lookup: {
          from: "readers",
          localField: "reader_id",
          foreignField: "_id",
          as: "reader"
        }
      },
      {
        $unwind: {
          path: "$reader",
          preserveNullAndEmptyArrays: true
        }
      },

      // join employee
      {
        $lookup: {
          from: "employees",
          localField: "employee_id",
          foreignField: "_id",
          as: "employee"
        }
      },
      {
        $unwind: {
          path: "$employee",
          preserveNullAndEmptyArrays: true
        }
      },

      // join book
      {
        $lookup: {
          from: "books",
          localField: "book_id",
          foreignField: "_id",
          as: "book"
        }
      },
      {
        $unwind: {
          path: "$book",
          preserveNullAndEmptyArrays: true
        }
      },

      // chọn field cần hiển thị
      {
        $project: {
          _id: 1,
          state: 1,
          request_at: 1,
          borrow_date: 1,
          return_date: 1,
          fine: 1,
          "reader._id": 1,
          "reader.id": { $ifNull: ["$reader.id", null] },
          "book.id": { $ifNull: ["$book.id", null] },
          "book._id": { $ifNull: ["$book._id", null] },
          "employee.name": { $ifNull: ["$employee.name", null] },
          "employee.id": { $ifNull: ["$employee.id", null] }

        }
      }
    ]);

    res.status(200).json(books);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getBorrowBookByReader = async (req, res) => {
  try {

    const { id } = req.query
    const books = await BorrowBook.aggregate([
      {
        $match: { reader_id: new mongoose.Types.ObjectId(id) }
      },



      // join employee
      {
        $lookup: {
          from: "employees",
          localField: "employee_id",
          foreignField: "_id",
          as: "employee"
        }
      },
      {
        $unwind: {
          path: "$employee",
          preserveNullAndEmptyArrays: true
        }
      },

      // join book
      {
        $lookup: {
          from: "books",
          localField: "book_id",
          foreignField: "_id",
          as: "book"
        }
      },
      {
        $unwind: {
          path: "$book",
          preserveNullAndEmptyArrays: true
        }
      },

      // chọn field cần hiển thị
      {
        $project: {
          _id: 1,
          state: 1,
          request_at: 1,
          borrow_date: 1,
          return_date: 1,
          hold_date: 1,
          fine: 1,
          "book._id": { $ifNull: ["$book._id", null] },
          "book.name": { $ifNull: ["$book.name", null] },
          "employee.name": { $ifNull: ["$employee.name", null] },
          "employee.id": { $ifNull: ["$employee.id", null] }

        }
      }
    ]);

    res.status(200).json(books);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getTotalLength = async (req, res) => {
  try {
    const censorBook = await BorrowBook.countDocuments({ state: { $in: ["Chờ duyệt", "Chờ nhận sách"] } })
    const acceptBorrowBook = await BorrowBook.countDocuments({ state: { $in: ["Đang mượn"] } })
    const borrowBook = await BorrowBook.find({})
    res.status(200).json({
      censorBook: censorBook,
      borrowBook: borrowBook.length,
      acceptBorrowBook: acceptBorrowBook,
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

exports.updateCensorBook = async (req, res) => {
  try {
    const { id } = req.query;
    const censorship = await BorrowBook.findByIdAndUpdate(id, req.body)
    if (!censorship) {
      return res.status(404).json({ message: "censorship not found" })
    }
    const updateCensorship = await BorrowBook.findById(id)
    res.status(200).json(updateCensorship)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

exports.updateAcceptBorrowBook = async (req, res) => {
  try {
    const { id } = req.query;
    const acceptBorrow = await BorrowBook.findByIdAndUpdate(id, req.body)
    if (!acceptBorrow) {
      return res.status(404).json({ message: "acceptBorrow not found" })
    }
    const updateAcceptBorrow = await BorrowBook.findById(id)
    res.status(200).json(updateAcceptBorrow)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

exports.getAcceptBorrowBook = async (req, res) => {
  try {
    const books = await BorrowBook.aggregate([
      {
        $match: { state: { $in: ["Đang mượn"] } }
      },
      // join reader
      {
        $lookup: {
          from: "readers",
          localField: "reader_id",
          foreignField: "_id",
          as: "reader"
        }
      },
      { $unwind: "$reader" },

      // join book
      {
        $lookup: {
          from: "books",
          localField: "book_id",
          foreignField: "_id",
          as: "book"
        }
      },
      { $unwind: "$book" },

      {
        $lookup: {
          from: "borrow_books",
          localField: "book_id",        // MASACH = code
          foreignField: "book_id",    // cột MASACH trong borrow_books
          as: "borrow_records"
        }
      },



      // chọn field cần hiển thị
      {
        $project: {
          _id: 1,
          "reader._id": 1,
          "reader.id": 1,
          // "reader.last_name": 1,
          // "reader.first_name": 1,
          request_at: 1,
          state: 1,
          "book._id": 1,
          "book.id": 1,
          "book.price": 1,
          "employee._id": 1,
          "employee.name": 1,
          borrow_date: 1

        }
      }
    ]);

    res.status(200).json(books);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


exports.createBorrowBook = async (req, res) => {
  try {
    const borrow = await BorrowBook.create(req.body)
    res.status(201).send(borrow)

  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

exports.deleteBorrowBookById = async (req, res) => {
  try {
    const { id } = req.query
    const book = await BorrowBook.findByIdAndDelete(id)
    if (!book) {
      return res.status(404).json({ message: "book not found" })
    }
    res.status(200).json({ message: "book delete successfully" })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

exports.getBorrowBookUser = async (req, res) => {
  try {
    const { userID, bookID } = req.query;

    // 🔹 Lấy user và JOIN sang reader
    const user = await User.findById(userID)
      .populate({
        path: 'reader_id',
        select: 'first_name last_name phone _id id'
      });

    // 🔹 Lấy book và JOIN sang publisher
    const book = await Book.findById(bookID)
      .populate({
        path: 'publisher_id',
        select: 'name address _id'
      })
      .select('name image id _id author publisher_id price');

    if (!user || !book) {
      return res.status(404).json({ message: "User hoặc Book không tồn tại" });
    }

    const reader = user.reader_id; // đã populate
    const publisher = book.publisher_id; // đã populate

    res.status(200).json({
      reader: reader ? {
        _id: reader._id,
        id: reader.id,
        name: `${reader.last_name} ${reader.first_name}`,
        phone: reader.phone
      } : null,

      book: {
        _id: book._id,
        id: book.id,
        price: book.price,
        name: book.name,
        image: book.image,
        author: book.author,
        publisher: publisher.name
      }
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
