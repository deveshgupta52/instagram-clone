import axios from "axios";
import { API_URL } from "../../shared/services/apiConfig";

const api=axios.create({
    baseURL:`${API_URL}/comment`,
    withCredentials:true
})

export const createComment=async(postId,content,parentId)=>{
    const response=await api.post("/create",{postId,content,parentId})
    return response.data
}

export const likeComment=async(commentId)=>{
    const response=await api.post("/like",{commentId})
    return response.data
}

export const getComments=async(postId)=>{
    const response=await api.get(`/post/${postId}`)
    return response.data
}