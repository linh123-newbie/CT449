const User = require('../models/user.model')
const Reader = require('../models/reader.model')



// exports.loginUser = async (req,res)=>{

//   try {
//       const users = await User.aggregate([
//         // join reader
//         {
//           $lookup: {
//             from: "reader",
//             localField: "reader_id",
//             foreignField: "_id",
//             as: "reader"
//           }
//         },
//         { $unwind: "$reader" },
  
//         // chọn field cần hiển thị
//         {
//           $project: {
//             _id: 1,
//             "reader._id": 1,
//             "reader.last_name": 1,
//             "reader.first_name": 1,
//             "reader.birth_date": 1,
//             "reader.gender": 1,
//             "reader.address": 1,
//             "reader.phone": 1,
//           }
//         }
//       ]);
  
//       res.status(200).json(users);
//     } catch (error) {
//       res.status(500).json({ error: error.message });
//     }


//   // try {
//   //   const {id, password} = req.body
//   //   const user = await User.findOne({id, password})
//   //   if(!user){
//   //     return res.status(401).json({message: "Sai ID hoặc mật khẩu"})
//   //   }
//   //   const { password: _, ...userData } = user.toObject();
//   //   res.status(200).json(userData);

//   // } catch (error) {
//   //   res.status(500).json({error:error.message})
//   // }
// }

exports.loginUser = async (req, res) => {
  try {
    const { username, password } = req.body;

    // 1. Tìm user theo username + password
    const user = await User.findOne({ username, password });
    if (!user) {
      return res.status(401).json({ message: "Sai tài khoản hoặc mật khẩu" });
    }

    // 2. Aggregate để join reader dựa trên user._id
    const users = await User.aggregate([
      { $match: { _id: user._id } },   // chỉ lấy đúng user vừa login

      {
        $lookup: {
          from: "readers",          // ⚠️ bảng thật sự trong Mongo là "readers"
          localField: "reader_id",
          foreignField: "_id",
          as: "reader"
        }
      },
      { $unwind: "$reader" },

      {
        $project: {
          _id: 1,
          username: 1,
          "reader._id": 1,
          
        }
      }
    ]);

    res.status(200).json(users[0]); // vì chỉ có 1 user
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


exports.createUser = async (req, res) => {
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
