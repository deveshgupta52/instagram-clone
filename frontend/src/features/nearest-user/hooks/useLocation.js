import { useDispatch, useSelector } from "react-redux"
import { getNearbyUsers, updateLocation } from "../services/location.api"
import { setError, setLoading, setNearbyUsers } from "../location.slice"
import { useEffect } from "react"


export const useLocation=()=>{
    
    const dispatch=useDispatch()
    const {nearbyUsers,loading,error}=useSelector((state)=>state.location)

    

    const fetchNearbyUsers=async(latitude, longitude)=>{
        dispatch(setLoading(true))
        try{
            const response=await getNearbyUsers(latitude,longitude)
            
            // Categorize users based on relationship
            const categorizedUsers = {
                connections: [
                    ...(response.followingUsers || []),
                    ...(response.followerUsers || [])
                ],
                suggested: response.unknownUsers || []
            };

            dispatch(setNearbyUsers(categorizedUsers))
        }catch(error){
            dispatch(setError(error.message))
        } finally {
            dispatch(setLoading(false))
        }
    }

    const handleUpdateLocation=async(latitude,longitude)=>{
        dispatch(setLoading(true))
        try{
            const response=await updateLocation(latitude,longitude)
            // NOTE: Don't set nearbyUsers here, as updateLocation only returns the current user object
            // dispatch(setNearbyUsers(response.data)) 
        }catch(error){
            dispatch(setError(error.message))
        } finally {
            dispatch(setLoading(false))
        }
    }

    return {
        
        fetchNearbyUsers,
        handleUpdateLocation
    }

}