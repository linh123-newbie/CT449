require("dotenv").config();
const express = require('express')
const cors = require('cors')
const mongoose = require('mongoose')
const app = express()

app.use(cors())
app.use(express.json())
app.use(express.urlencoded({extended:false}))

app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:5174']
}))

app.listen(5000, ()=>{
    console.log('server is running on port 5000')
})

app.get('/', (req, res)=>{
    res.send("hello linh")
})

const publisherRoutes = require('./routes/publisher.route')
const bookRoutes = require('./routes/book.route')
const kindRoutes = require('./routes/kind.route')
const readerRoutes = require('./routes/reader.route')
const employeeRoutes = require('./routes/employee.route')
const dataRoutes = require('./routes/data.route')
const borrowBookRoutes = require('./routes/borrow_book.route')
const userRoutes = require('./routes/user.route')
app.use("/api/publisher", publisherRoutes)
app.use("/api/book", bookRoutes)
app.use("/api/kind", kindRoutes)
app.use("/api/reader", readerRoutes)
app.use("/api/employee", employeeRoutes)
app.use("/api/data", dataRoutes)
app.use("/api/borrow", borrowBookRoutes)
app.use("/api/user", userRoutes)

mongoose.connect('mongodb+srv://gialinh0167:01656107662a@cluster0.ifimbiy.mongodb.net/WebProject?retryWrites=true&w=majority&appName=Cluster0')
  .then(() => console.log('Connected!'))
  .catch((err)=>{
    console.error("connect failed" ,err)
  })




