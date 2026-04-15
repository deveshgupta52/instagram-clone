import axios from 'axios'
import { API_URL } from '../../shared/services/apiConfig'

const api = axios.create({
  baseURL: `${API_URL}/users`,
  withCredentials: true
});


export const searchUser=async(query,page)=>{
    const response=await api.get(`/search-user?q=${query}&page=${page}`)
    return response.data
}
