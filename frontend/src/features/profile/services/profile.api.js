import axios from "axios";

const api=axios.create({
    baseURL:"http://localhost:3000/api",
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