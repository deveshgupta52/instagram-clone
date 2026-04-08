import {setUsers,setLoading,setError} from "../search.slice"
import { useDispatch } from "react-redux"
import { searchUser } from "../services/search.api"

export const useSearch=()=>{
    const dispatch=useDispatch()
const handleSearchUser=async(query,page)=>{

        try {
            dispatch(setLoading(true))
        const response=await searchUser(query,page)
            dispatch(setUsers(response.users))
        dispatch(setLoading(false))
        } catch (error) {
        dispatch(setError(error))
        dispatch(setLoading(false))
        }finally{
            dispatch(setLoading(false))
        }
    }

    return {handleSearchUser}

}