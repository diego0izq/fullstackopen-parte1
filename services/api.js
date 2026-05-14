import axios from 'axios'

const baseUrl = 'https://jsonplaceholder.typicode.com/users'

const getAll = () => {
  return axios.get(baseUrl)
}

const create = (newObj) => {
  return axios.post(baseUrl, newObj)
}

export default { getAll, create }