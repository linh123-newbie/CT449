import axios from 'axios'
const url = "http://localhost:5000/api/publisher"

export const getPublishers = ()=> axios.get(`${url}/getPublishers`)