import axios from 'axios'
const url = "http://localhost:5000/api/book"

export const getBooks = ()=> axios.get(`${url}/getBooks`)
export const createBook = (data)=> axios.post(`${url}/createBook`, data,
    {
        headers:{"Content-Type": "multipart/form-data"}
    }
)
export const updateBook = (data, id)=> axios.put(`${url}/updateBookById?id=${id}`, data,
    {
        headers:{"Content-Type": "multipart/form-data"}
    }
)

export const deleteBook = (id)=> axios.delete(`${url}/deleteBook?id=${id}`)