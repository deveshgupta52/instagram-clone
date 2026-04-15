import { setComments, setLoading, setError } from "../comment.slice"
import { createComment, getComments, likeComment } from "../services/comment.api"
import { useDispatch, useSelector } from "react-redux"

export const useComment=()=>{
    const dispatch=useDispatch()
    const {comments}=useSelector((state)=>state.comment)
    const {user}=useSelector((state)=>state.auth)

    const handleCreateComment=async(postId,content,parentId)=>{
        try{
            dispatch(setLoading(true))
            const response=await createComment(postId,content,parentId)
            dispatch(setComments([response.comment,...comments]))
        }catch(err){
            console.log(err)
        }finally{
            dispatch(setLoading(false))
        }
    }

    const handleGetComments=async(postId)=>{
        try{
            dispatch(setLoading(true))
            const response=await getComments(postId)
            dispatch(setComments(response.comments))
        }catch(err){
            console.log(err)
        }finally{
            dispatch(setLoading(false))
        }
    }

    const handleLikeComment=async(commentId)=>{
        try{
            const response=await likeComment(commentId)
            return response
        }catch(err){
            console.log(err)
        }
    }

    return {
        handleCreateComment,
        handleGetComments,
        handleLikeComment
    }
}