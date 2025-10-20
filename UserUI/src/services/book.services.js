import axios from 'axios'
const url = "http://localhost:5000/api/book"

export const getBooks = ()=> axios.get(`${url}/getBooksUser`)
export const getRelatedBooks = (id)=> axios.get(`${url}/getRelatedBook?id=${id}`)
export const getDetailBook = (id)=> axios.get(`${url}/getDetailBookUser?id=${id}`)