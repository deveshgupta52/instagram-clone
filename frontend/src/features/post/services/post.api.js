import axios from 'axios'

const api=axios.create({
    baseURL:"http://localhost:3000/api/posts",
    withCredentials:true
})


export const getFeed=async()=>{
    const response=await api.get('/feed')
    return response.data
}

export const createPost=async(imageFile,caption)=>{

    const formData=new FormData()

    formData.append("chacha",imageFile)
    formData.append("caption",caption)
    const response=await api.post('/',formData)
    return response.data
}

export const likePost=async(postid)=>{
    const response=await api.post(`/like/${postid}`)
    return response.data
}

export const unlikePost=async(postid)=>{
    const response=await api.post(`/unlike/${postid}`)
    return response.data
}