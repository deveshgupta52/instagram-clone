import { setLoading,setUser, setError } from "../auth.slice"
import { login, register, getMe, checkUsernameAvailability } from "../services/auth.api"
import { useDispatch } from "react-redux"

export const useAuth=()=>{
    const dispatch=useDispatch()

const handleLogin=async(username ,password)=>{
    dispatch(setLoading(true))
    dispatch(setError(null))
    try {
        const response= await login(username,password)
        dispatch(setUser(response.user))
    } catch (error) {
        const message = error.response?.data?.message || "Login failed. Please try again."
        dispatch(setError(message))
        console.error("Login error:", message)
    } finally {
        dispatch(setLoading(false))
    }
}

const handleRegister=async(username ,email,password)=>{
    dispatch(setLoading(true))
    dispatch(setError(null))
    try {
        const response= await register(username,email,password)
        dispatch(setUser(response.user))
    } catch (error) {
        const message = error.response?.data?.message || "Registration failed. Please try again."
        dispatch(setError(message))
        console.error("Registration error:", message)
    } finally {
        dispatch(setLoading(false))
    }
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

const handleCheckUsername=async(username)=>{
    try {
        const response = await checkUsernameAvailability(username)
        return response
    } catch (error) {
        console.error("Username check failed:", error)
        return { available: false, error: true }
    }
}

const handleLogout=async()=>{
    dispatch(setLoading(true))
    try {
        const response= await logout()
        dispatch(setUser(null))
    } catch (error) {
        console.error("Logout failed:", error)
        dispatch(setUser(null))
    } finally {
        dispatch(setLoading(false))
    }
}

return {
handleLogin,handleRegister,handleGetMe,handleCheckUsername,handleLogout
}

}