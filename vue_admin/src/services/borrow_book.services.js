import axios from 'axios'
const url = "http://localhost:5000/api/borrow"

export const getTotalLength = ()=> axios.get(`${url}/getTotalLength`)
export const getCensorBooks = ()=> axios.get(`${url}/getCensorBook`)
export const getAcceptBorrowBook = ()=> axios.get(`${url}/getAcceptBorrowBook`)
export const getBorrowBooks = ()=> axios.get(`${url}/getBorrowBook`)
export const deleteBorrowBook = (id)=> axios.delete(`${url}/deleteBorrowBook?id=${id}`)
export const updateCensorBook = (data, id)=> axios.put(`${url}/updateCensorBook?id=${id}`, data,
    {
        headers:{"Content-Type": "application/json"}
    }
)
export const updateAcceptBorrowBook = (data, id)=> axios.put(`${url}/updateAcceptBorrowBook?id=${id}`, data,
    {
        headers:{"Content-Type": "application/json"}
    }
)
