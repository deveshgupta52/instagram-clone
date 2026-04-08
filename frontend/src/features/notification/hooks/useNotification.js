import { useDispatch, useSelector } from "react-redux"
import {setNotifications,setLoading,setError} from "../notification.slice"
import { getNotifications } from "../services/notification.api"

export const useNotification=()=>{
    const dispatch=useDispatch()
   
    const handleGetNotifications=async()=>{
        try {
            dispatch(setLoading(true))
            const response=await getNotifications()
            dispatch(setNotifications(response.notifications || []))
        } catch (error) {
            dispatch(setError(error.response?.data?.message || error.message))
        } finally {
            dispatch(setLoading(false))
        }
    }
    return {
        handleGetNotifications
    }
}