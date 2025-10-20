import axios from 'axios'
const url = "http://localhost:5000/api/kind"

export const getKinds = ()=> axios.get(`${url}/getKinds`)