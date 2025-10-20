import axios from 'axios'
const url = "http://localhost:5000/api/borrow"

export const getBorrowBookByReader = (id)=> axios.get(`${url}/getBorrowBookByReader?id=${id}`)
export const getBorrowBookUser = (userID, bookID)=> axios.get(`${url}/getBorrowBookUser?userID=${userID}&bookID=${bookID}`)

export const createBorrowBook = (data)=> axios.post(`${url}/createBorrowBook`, data,
    {
       headers:{"Content-Type": "application/json"} 
    }
)
