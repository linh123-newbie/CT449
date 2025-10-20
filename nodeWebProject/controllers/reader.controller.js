const Reader = require('../models/reader.model')
const User = require('../models/user.model')
const user = require('../models/user.model')
exports.getReader = async (req, res)=>{
  try {
    const reader = await Reader.find({})
    res.status(200).json(reader)
  } catch (error) {
    res.status(500).json({error: error.message})
  }
}

exports.getReaderById = async (req, res)=>{
  try {
    const {id} = req.query; //get id from query string
    const reader = await Reader.findById(id)
    res.status(200).json(reader)
  } catch (error) {
    res.status(500).json({error:error.message})
  }
}

exports.deleteReaderById = async(req,res)=>{
  try {
    const {id} = req.query
    const reader = await Reader.findByIdAndDelete(id)
    if(!reader){
      return res.status(404).json({message:"reader not found"})
    }
    await User.findOneAndDelete({reader_id: id})
    res.status(200).json( {message:"reader and account delete successfully"})
  } catch (error) {
    res.status(500).json({error:error.message})
  }
}

exports.createReader = async (req, res) => {
  try {
    const { last_name, first_name, birth_date, gender, address, phone, username, password } = req.body;

    // ✅ Kiểm tra trùng username
    const existingUser = await User.findOne({ username });
    if (existingUser) {
      return res.status(400).json({ message: 'Username already exists' });
    }

    // 🟢 Tạo ID tự động (R0001, R0002, ...)
    const lastReader = await Reader.findOne().sort({ id: -1 }).exec();
    let newIdNumber = 1;
    if (lastReader && lastReader.id) {
      const lastNum = parseInt(lastReader.id.slice(1)); // "R003" → 3
      newIdNumber = lastNum + 1;
    }
    const newId = "R" + newIdNumber.toString().padStart(3, "0"); // 👉 R001, R002,...

    // 🟢 Tạo Reader mới
    const reader = await Reader.create({
      id: newId,
      last_name,
      first_name,
      birth_date,
      gender,
      address,
      phone
    });

    // 🟢 Tạo User account liên kết reader_id
    const user = await User.create({
      username,
      password,
      reader_id: reader._id
    });

    res.status(201).json({
      message: "Reader and account created successfully",
      reader,
      user
    });

  } catch (error) {
    console.error("❌ Error creating reader:", error);
    res.status(500).json({ error: error.message });
  }
};


exports.updateReaderById = async (req,res)=>{
  try {
    const {id} = req.query;
    const reader = await Reader.findByIdAndUpdate(id, req.body)
    if(!reader){
      return res.status(404).json({message: "reader not found"})
    }
    const updateReader = await Reader.findById(id)
    res.status(200).json(updateReader)
  } catch (error) {
    res.status(500).json({error:error.message})
  }
}