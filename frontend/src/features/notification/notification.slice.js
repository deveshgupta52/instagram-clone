import {createSlice} from "@reduxjs/toolkit"

const initialState={
    notifications:[],
    loading:false,
    error:null
}

const notificationSlice=createSlice({
    name:"notification",
    initialState,
    reducers:{
        setNotifications:(state,action)=>{
            state.notifications=action.payload
        },
        setLoading:(state,action)=>{
            state.loading=action.payload
        },
        setError:(state,action)=>{
            state.error=action.payload
        }
    }
})

export const {setNotifications,setLoading,setError}=notificationSlice.actions
export default notificationSlice.reducer