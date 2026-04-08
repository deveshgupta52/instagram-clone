import axios from "axios"


const api=axios.create({
    baseURL:"http://localhost:3000/api/users",
    withCredentials:true
})


export const searchUser=async(query,page)=>{
    const response=await api.get(`/search-user?q=${query}&page=${page}`)
    return response.data
}
