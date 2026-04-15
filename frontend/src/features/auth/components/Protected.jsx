import { useEffect } from 'react'
import { Navigate } from 'react-router'
import { useSelector } from 'react-redux'
import { connectSocket, disconnectSocket } from '../../shared/services/socket.service'

const Protected = ({children}) => {
    const {user, loading}=useSelector((state)=>state.auth)

    useEffect(()=>{
        if(user){
            connectSocket(user._id)
        }
        return ()=>{
            disconnectSocket()
        }
    },[user])

    if(loading){
        return <div>Loading...</div>
    }

    if(!user && !loading){
        return <Navigate to="/login" />
    }
  return (
    children
  )
}

export default Protected