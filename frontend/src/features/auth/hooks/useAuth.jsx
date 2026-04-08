
import { setLoading,setUser } from "../auth.slice"
import { login, register, getMe } from "../services/auth.api"
import { useDispatch } from "react-redux"






export const useAuth=()=>{
    const dispatch=useDispatch()

const handleLogin=async(username ,password)=>{
    dispatch(setLoading(true))
   const response= await login(username,password)
   dispatch(setUser(response.user))

    dispatch(setLoading(false))
}

const handleRegister=async(username ,email,password)=>{
    dispatch(setLoading(true))
   const response= await register(username,email,password)
   dispatch(setUser(response.user))
    dispatch(setLoading(false))
}

const handleGetMe=async()=>{
    dispatch(setLoading(true))
    try {
        const response= await getMe()
        if(response.user){
            dispatch(setUser(response.user))
        }
    } catch (error) {
        console.error("Auth check failed:", error)
        dispatch(setUser(null))
    } finally {
        dispatch(setLoading(false))
    }
}

return {
handleLogin,handleRegister,handleGetMe
}

}