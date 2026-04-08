import { createSlice } from "@reduxjs/toolkit";

const initialState={
    profile:null,
    loading:false,
    error:null,
    followers:[],
    following:[]
}

const profileSlice=createSlice({
    name:"profile",
    initialState,
    reducers:{
        setProfile:(state,action)=>{
            state.profile=action.payload
        },
        setLoading:(state,action)=>{
            state.loading=action.payload
        },  
        setError:(state,action)=>{
            state.error=action.payload
        },
        setFollowers:(state,action)=>{
            state.followers=action.payload
        },
        setFollowing:(state,action)=>{
            state.following=action.payload
        }
    }
})

export const {setProfile,setLoading,setError,setFollowers,setFollowing}=profileSlice.actions
export default profileSlice.reducer