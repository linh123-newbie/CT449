import axios from 'axios'
const url = "http://localhost:5000/api/data"

export const getTotalLength = ()=> axios.get(`${url}/getTotalLength`)