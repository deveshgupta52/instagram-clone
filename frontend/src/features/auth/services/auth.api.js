import axios from 'axios'
import { API_URL } from '../../shared/services/apiConfig'

const api=axios.create({
    baseURL:`${API_URL}/auth`,
    withCredentials:true
})


export const login=async(username ,password )=>{
     const response=await api.post('/login',{username,password})
      return response.data
}

export const register=async(username,email,password)=>{
    const response=await api.post('/register',{username,email,password})
    return response.data
}

export const getMe=async()=>{
   const response=await api.get('/get-me')
   return response.data
}

export const checkUsernameAvailability=async(username)=>{
    const response=await api.get(`/check-username/${username}`)
    return response.data
}

export const logout=async()=>{
   const response=await api.post('/logout')
   return response.data
}