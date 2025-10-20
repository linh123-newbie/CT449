import axios from 'axios'
const url = "http://localhost:5000/api/employee"

export const getEmployees = ()=> axios.get(`${url}/getEmployees`)
export const deleteEmployee = (id)=> axios.delete(`${url}/deleteEmployee?id=${id}`)
export const createEmployee = (data)=> axios.post(`${url}/createEmployee`, data,
    {
       headers:{"Content-Type": "application/json"} 
    }
)
export const loginEmployee = (data)=> axios.post(`${url}/loginEmployee`, data,
    {
       headers:{"Content-Type": "application/json"} 
    }
)
export const loginAdmin = (data)=> axios.post(`${url}/loginEmployee`, data,
    {
       headers:{"Content-Type": "application/json"} 
    }
)
export const updateEmployee = (data, id)=> axios.put(`${url}/updateEmployee?id=${id}`, data,
    {
        headers:{"Content-Type": "application/json"}
    }
)
