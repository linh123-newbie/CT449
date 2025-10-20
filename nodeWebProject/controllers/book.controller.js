const { default: mongoose } = require('mongoose');
const Book = require('../models/book.model');
const s3 = require("../service/s3");

exports.getBookUser = async (req, res)=>{
  try {
    const books = await Book.find().select("_id name image").lean()
    res.status(200).json(books)
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

exports.getDetailBook = async (req, res)=>{
  try {
    const {id} = req.query;
    const books = await Book.aggregate([

      {$match: {_id: new mongoose.Types.ObjectId(id)}},

      // join publisher
      {
        $lookup: {
          from: "publishers",
          localField: "publisher_id",
          foreignField: "_id",
          as: "publisher"
        }
      },
      { $unwind: "$publisher" },

      // join kind
      {
        $lookup: {
          from: "kinds",
          localField: "kind",
          foreignField: "_id",
          as: "kind"
        }
      },
      {
        $lookup: {
          from: "borrow_books",
          localField: "_id",       
          foreignField: "book_id",    
          as: "borrow_records"
        }
      },
      {
        $addFields: {
          borrowed_count: {
            $size: {
              $filter: {
                input: "$borrow_records",
                as: "record",
                cond: {
                  $or:[
                    {
                    $eq: ["$$record.state", "Đang mượn"] },
                    {
                    $eq: ["$$record.state", "Chờ nhận sách"] }
                    
                  ]
              }
            }
          }
        },
      }
    
    },{
    
        $addFields: {
          available_books: { $subtract: ["$total_books", "$borrowed_count"] }
        }
      },
      // chọn field cần hiển thị
      {
        $project: {
          _id: 1,
          id: 1,
          name: 1,
          description: 1,
          price: 1,
          total_books: 1,
          publish_year: 1,
          author: 1,
          image: 1,
          "publisher._id": 1,
          "publisher.name": 1,
          "kind._id": 1,
          "kind.name": 1,
          available_books: 1
        }
      }
    ]);

    res.status(200).json(books[0]||null)
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

exports.getRelatedBook = async (req, res) => {
  try {
    const { id } = req.query;

    const books = await Book.aggregate([
      { $match: { _id: new mongoose.Types.ObjectId(id) } },

      // lấy sách cùng thể loại
      {
        $lookup: {
          from: "books",
          let: { kindIds: "$kind", bookId: "$_id" }, // kind là array ObjectId
          pipeline: [
            {
              $match: {
                $expr: {
                  $and: [
                    { $ne: ["$_id", "$$bookId"] }, // bỏ chính nó
                    {
                      $gt: [
                        { $size: { $setIntersection: ["$kind", "$$kindIds"] } },
                        0,
                      ], // ít nhất 1 thể loại trùng
                    },
                  ],
                },
              },
            },
            // { $limit: 5 }, // lấy tối đa 5 sách liên quan
            { $project: { _id: 1, name: 1, image: 1 } },
          ],
          as: "relatedBooks",
        },
      },

      {
        $project: {
          relatedBooks: 1,
        },
      },
    ]);

    res.status(200).json(books[0].relatedBooks);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};



exports.getBook = async (req, res) => {
  try {
    const books = await Book.aggregate([
      // join publisher
      {
        $lookup: {
          from: "publishers",
          localField: "publisher_id",
          foreignField: "_id",
          as: "publisher"
        }
      },
      { $unwind: "$publisher" },

      // join kind
      {
        $lookup: {
          from: "kinds",
          localField: "kind",
          foreignField: "_id",
          as: "kind"
        }
      },

      // join borrow_book
      {
        $lookup: {
          from: "borrow_books",
          localField: "_id",        // MASACH = code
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
                  $or:[
                    {
                    $eq: ["$$record.state", "Đang mượn"] },
                    {
                    $eq: ["$$record.state", "Chờ nhận sách"] }
                    
                  ]
              }
            }
          }
        },
      }
    
    },
      
    

      // chọn field cần hiển thị
      {
        $project: {
          _id: 1,
          id: 1,
          code: 1,
          name: 1,
          price: 1,
          total_books: 1,
          publish_year: 1,
          author: 1,
          image: 1,
          "publisher._id": 1,
          "publisher.name": 1,
          "kind._id": 1,
          "kind.name": 1,
          borrowed_count: 1
        }
      }
    ]);

    res.status(200).json(books);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.createBook = async (req, res) => {
  try {
    let { name, author, publisher_id, total_books, price, kind, publish_year } = req.body;

    // Chuyển ID về ObjectId nếu cần
    if (publisher_id) {
      publisher_id = new mongoose.Types.ObjectId(publisher_id);
    }
    if (Array.isArray(kind)) {
      kind = kind.map(id => new mongoose.Types.ObjectId(id));
    }

    // 🟢 Tạo mã sách tự động (B0001, B0002, ...)
    const lastBook = await Book.findOne().sort({ id: -1 }).exec();
    let newIdNumber = 1;
    if (lastBook && lastBook.id) {
      const lastNum = parseInt(lastBook.id.slice(1)); // "B015" -> 15
      newIdNumber = lastNum + 1;
    }
    const newId = "B" + newIdNumber.toString().padStart(3, "0");

    // 🖼️ Upload ảnh (nếu có)
    let image = "";
    if (req.file) {
      const params = {
        Bucket: process.env.AWS_BUCKET_NAME,
        Key: `books/${Date.now()}_${req.file.originalname}`,
        Body: req.file.buffer,
      };
      const uploadResult = await s3.upload(params).promise();
      image = uploadResult.Location;
    }

    // 🟢 Tạo sách mới
    const book = await Book.create({
      id: newId,
      name,
      author,
      publisher_id,
      total_books,
      price,
      kind,
      publish_year,
      image,
    });

    res.status(201).send(book);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};



exports.deleteBookById = async(req,res)=>{
  try {
    const {id} = req.query
    const oldBook = await Book.findById(id)
    if(!oldBook){
      return res.status(404).json({message:"book not found"})
    }
    if (oldBook.image) {
      const oldKey = oldBook.image.split("/").slice(-2).join("/"); // tách ra books/...jpg
      await s3.deleteObject({
        Bucket: process.env.AWS_BUCKET_NAME,
        Key: oldKey
      }).promise();
    }
    await Book.findByIdAndDelete(id)

    res.status(200).json( {message:"book delete successfully"})
  } catch (error) {
    res.status(500).json({error:error.message})
  }
}

exports.updateBookById = async (req,res)=>{
  try {
    const {id} = req.query;
    let updateBook = {...req.body}
    if(updateBook.publisher_id){
      updateBook.publisher_id = new mongoose.Types.ObjectId(updateBook.publisher_id)
    }
    if(Array.isArray(updateBook.kind)){
      updateBook.kind = updateBook.kind.map((k)=>new mongoose.Types.ObjectId(k))
    }
    if(req.file){
      const oldBook = await Book.findById(id)
      if (oldBook.image) {
        const oldKey = oldBook.image.split("/").slice(-2).join("/"); // tách ra books/...jpg
        await s3.deleteObject({
          Bucket: process.env.AWS_BUCKET_NAME,
          Key: oldKey
        }).promise();
      }
      const params={
        Bucket: process.env.AWS_BUCKET_NAME,
        Key: `books/${Date.now()}_${req.file.originalname}`,
        Body: req.file.buffer,
        // ContentType: req.file.mimetype,
        // ACL: "public-read" // cho phép public
      }
      const uploadResult = await s3.upload(params).promise()
      updateBook.image = uploadResult.Location
    }
    const book = await Book.findByIdAndUpdate(id, updateBook)

    res.status(200).json(updateBook)
  } catch (error) {
    res.status(500).json({error:error.message})
  }
}