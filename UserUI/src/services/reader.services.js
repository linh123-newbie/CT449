import axios from 'axios'
const url = "http://localhost:5000/api/reader"


export const createReader = (data)=> axios.post(`${url}/createReader`, data,
    {
       headers:{"Content-Type": "application/json"} 
    }
)

export const getReaderById = (id)=> axios.get(`${url}/getReaderById?id=${id}`)
