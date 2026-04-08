import { setFeed,setLoading,updateLikeCount } from "../post.slice";
import { createPost, getFeed, likePost, unlikePost } from "../services/post.api";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { getSocket } from "../../shared/services/socket.service";


export const usePost=()=>{
  const dispatch=useDispatch()
  const { feed, loading } = useSelector((state) => state.post)

  async function handleGetFeed(){
    dispatch(setLoading(true))
          const data=await getFeed()
          dispatch(setFeed(data.posts))
          dispatch(setLoading(false))
   }

   async function handleCreatePost(imageFile,caption){
      dispatch(setLoading(true))
      const data=await createPost(imageFile,caption)
      dispatch(setFeed([...(feed || []),data.post]))
      dispatch(setLoading(false))
   }

   async function handleLikePost(postid){
      // Optimistic update — instant UI change
      const updated = (feed || []).map(post =>
        post._id === postid
          ? { ...post, isLiked: true, likesCount: (post.likesCount || 0) + 1 }
          : post
      )
      dispatch(setFeed(updated))

      try {
        await likePost(postid)
      } catch(err) {
        // Revert on failure
        dispatch(setFeed(feed))
      }
   }

   async function handleUnlikePost(postid){
      // Optimistic update — instant UI change
      const updated = (feed || []).map(post =>
        post._id === postid
          ? { ...post, isLiked: false, likesCount: Math.max((post.likesCount || 0) - 1, 0) }
          : post
      )
      dispatch(setFeed(updated))

      try {
        await unlikePost(postid)
      } catch(err) {
        // Revert on failure
        dispatch(setFeed(feed))
      }
   }

   function useSocketLikeUpdates(){
      useEffect(()=>{
         const socket=getSocket()
         if(!socket) return

         const handlePostLiked=({postId,likesCount})=>{
            dispatch(updateLikeCount({postId,likesCount}))
         }

         socket.on("postLiked",handlePostLiked)

         return ()=>{
            socket.off("postLiked",handlePostLiked)
         }
      },[])
   }

   return {loading,handleGetFeed,handleCreatePost,handleLikePost,handleUnlikePost,useSocketLikeUpdates}
}