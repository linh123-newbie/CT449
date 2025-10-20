import axios from 'axios'
const url = "http://localhost:5000/api/user"

export const loginUser = (data)=> axios.put(`${url}/loginUser`, data,
    {
       headers:{"Content-Type": "application/json"} 
    }
)
export const createUser = (data)=> axios.post(`${url}/createUser`, data,
    {
       headers:{"Content-Type": "application/json"} 
    }
)