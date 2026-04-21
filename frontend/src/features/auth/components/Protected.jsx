import { useEffect } from 'react'
import { Navigate } from 'react-router'
import { useSelector } from 'react-redux'
import { connectSocket, disconnectSocket } from '../../shared/services/socket.service'
import LoadingScreen from '../../shared/components/LoadingScreen'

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
        return <LoadingScreen />
    }

    if(!user && !loading){
        return <Navigate to="/login" />
    }
  return (
    children
  )
}

export default Protected