import { createSlice } from "@reduxjs/toolkit";

const commentSlice=createSlice({
    name:"comment",
    initialState:{
        comments:[],
        commentsLoading:false,
        error:null
    },
    reducers:{
        setComments:(state,action)=>{
            state.comments=action.payload
        },
        addComment:(state,action)=>{
            state.comments.push(action.payload)
        },
        setLoading:(state,action)=>{
            state.loading=action.payload
        },
        setError:(state,action)=>{
            state.error=action.payload
        }
    }
})

export const {setComments,setLoading,setError,addComment}=commentSlice.actions
export default commentSlice.reducer