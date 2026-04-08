import {createSlice} from "@reduxjs/toolkit"

const postSlice=createSlice({
    name:"post",
    initialState:{
        post:null,
        feed:null,
        loading:false,
        error:null
    },
    reducers:{
        setPost:(state,action)=>{
            state.post=action.payload
        },
        setFeed:(state,action)=>{
            state.feed=action.payload
        },
        setLoading:(state,action)=>{
            state.loading=action.payload
        },
        setError:(state,action)=>{
            state.error=action.payload
        },
        updateLikeCount:(state,action)=>{
            const {postId,likesCount}=action.payload
            if(state.feed){
                const post=state.feed.find(p=>p._id===postId)
                if(post) post.likesCount=likesCount
            }
        }
    }
})

export const {setPost,setFeed,setLoading,setError,updateLikeCount}=postSlice.actions
export default postSlice.reducer