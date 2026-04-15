import { getSocket } from '../../shared/services/socket.service';
import { useDispatch } from 'react-redux';
import { useEffect } from 'react';
import { setComments, setLoading, setError, addComment } from '../comment.slice';
import { useSelector } from 'react-redux';
export const useCommentSocket=()=>{
    const socket=getSocket();
    const dispatch=useDispatch();
    const comments=useSelector((state)=>state.comment.comments)
     
    useEffect(()=>{
        if(!socket) return;
         

        socket.on("commentAdded",({postId,comment})=>{
            dispatch(addComment(comment))
        })

        return()=>{
            socket.off("commentAdded")
        }


        
    },[socket]) 
}
