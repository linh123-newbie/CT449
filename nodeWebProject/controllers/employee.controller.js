const Employee = require('../models/employee.model')

exports.getEmployee = async (req, res)=>{
  try {
    const employee = await Employee.find({})
    res.status(200).json(employee)
  } catch (error) {
    res.status(500).json({error: error.message})
  }
}

exports.deleteEmployeeById = async(req,res)=>{
  try {
    const {id} = req.query
    const employee = await Employee.findByIdAndDelete(id)
    if(!employee){
      return res.status(404).json({message:"employee not found"})
    }
    res.status(200).json( {message:"employee delete successfully"})
  } catch (error) {
    res.status(500).json({error:error.message})
  }
}

exports.createEmployee = async (req, res) => {
  try {
    // Tìm employee có id lớn nhất
    const lastEmployee = await Employee.findOne().sort({ id: -1 }).exec();

    let newIdNumber = 1;
    if (lastEmployee && lastEmployee.id) {
      // Lấy số từ id cũ, ví dụ "ST0006" -> 6
      const lastIdNum = parseInt(lastEmployee.id.slice(2));
      newIdNumber = lastIdNum + 1;
    }

    // Format lại id mới: ST0007
    const newId = "ST" + newIdNumber.toString().padStart(4, "0");

    // Tạo nhân viên mới
    const employee = await Employee.create({
      ...req.body,
      id: newId,
      password: newId // nếu bạn muốn password = id
    });

    res.status(201).json(employee);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


exports.updateEmployeeById = async (req,res)=>{
  try {
    const {id} = req.query;
    const employee = await Employee.findByIdAndUpdate(id, req.body)
    if(!employee){
      return res.status(404).json({message: "employee not found"})
    }
    const updateEmployee = await Employee.findById(id)
    res.status(200).json(updateEmployee)
  } catch (error) {
    res.status(500).json({error:error.message})
  }
}

exports.loginEmployee = async (req,res)=>{
  try {
    const {id, password} = req.body
    const employee = await Employee.findOne({id, password})
    if(!employee){
      return res.status(401).json({message: "Sai ID hoặc mật khẩu"})
    }
    const { password: _, ...employeeData } = employee.toObject();
    res.status(200).json(employeeData);

  } catch (error) {
    res.status(500).json({error:error.message})
  }
}