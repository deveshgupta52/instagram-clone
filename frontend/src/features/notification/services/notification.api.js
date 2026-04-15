import axios from 'axios'
import { API_URL } from '../../shared/services/apiConfig'

const api=axios.create({
    baseURL:`${API_URL}/notification`,
    withCredentials:true
})

export const getNotifications=async()=>{
    const response=await api.get("/users/notifications")
    return response.data
}