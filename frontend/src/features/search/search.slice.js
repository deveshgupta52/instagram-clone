import { createSlice } from "@reduxjs/toolkit";

const searchSlice=createSlice({
    name:"search",
    initialState:{
        users:[],
        loading:false,
        error:null
    },
    reducers:{
        setUsers:(state,action)=>{
            state.users=action.payload
        },
        setLoading:(state,action)=>{
            state.loading=action.payload
        },
        setError:(state,action)=>{
            state.error=action.payload
        }
    }
})

export const {setUsers,setLoading,setError}=searchSlice.actions
export default searchSlice.reducer