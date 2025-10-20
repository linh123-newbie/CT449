import axios from 'axios'
const url = "http://localhost:5000/api/reader"

export const getReaders = ()=> axios.get(`${url}/getReaders`)
export const deleteReader = (id)=> axios.delete(`${url}/deleteReader?id=${id}`)
export const createReader = (data)=> axios.post(`${url}/createReader`, data,
    {
       headers:{"Content-Type": "application/json"} 
    }
)
export const updateReader = (data, id)=> axios.put(`${url}/updateReader?id=${id}`, data,
    {
        headers:{"Content-Type": "application/json"}
    }
)