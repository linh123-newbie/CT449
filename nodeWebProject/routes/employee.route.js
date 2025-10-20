const express = require('express');
const router = express.Router();
const employeeController = require("../controllers/employee.controller")
router.get('/getEmployees', employeeController.getEmployee);
router.delete("/deleteEmployee", employeeController.deleteEmployeeById)
router.post("/createEmployee", employeeController.createEmployee)
router.put("/updateEmployee", employeeController.updateEmployeeById)
router.post("/loginEmployee", employeeController.loginEmployee)
router.post("/loginAdmin", employeeController.loginEmployee)

module.exports = router;
