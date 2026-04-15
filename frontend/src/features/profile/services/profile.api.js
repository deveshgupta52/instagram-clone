import axios from "axios";
import { API_URL } from "../../shared/services/apiConfig";

const api=axios.create({
    baseURL: `${API_URL}`,
    withCredentials:true
})

export const getUserProfile=async(username)=>{
    const response=await api.get(`/users/profile/${username}`)
    return response.data
}

export const editProfile=async(formData)=>{
    const response=await api.patch(`/edit-profile`,formData)
    return response.data
}

export const getFollowers=async(username)=>{
    const response=await api.get(`/users/followers/${username}`)
    return response.data
}

export const getFollowing=async(username)=>{
    const response=await api.get(`/users/following/${username}`)
    return response.data
}

export const followUser=async(username)=>{
    const response=await api.post(`/users/follow/${username}`)
    return response.data
}

export const unfollowUser=async(username)=>{
    const response=await api.post(`/users/unfollow/${username}`)
    return response.data
}