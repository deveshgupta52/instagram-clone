import { createSlice } from "@reduxjs/toolkit";

const locationSlice=createSlice({
    name:"location",
    initialState:{
         nearbyConnections:[], // Followers/Following
         nearbySuggested:[],   // Unknown users
         loading:false,
         error:null,
         currentUserLocation: null // { latitude, longitude }
     },
     reducers:{
         setNearbyUsers:(state,action)=>{
             // Expecting { connections: [], suggested: [] }
             state.nearbyConnections = action.payload.connections;
             state.nearbySuggested = action.payload.suggested;
         },
         setLoading:(state,action)=>{
             state.loading=action.payload
         },
         setError:(state,action)=>{
             state.error=action.payload
         },
         setCurrentUserLocation:(state,action)=>{
             state.currentUserLocation=action.payload
         },
         updateUserLocation:(state,action)=>{
             const {userId, latitude, longitude} = action.payload
             console.log(`Socket Update Triggered: User ${userId} moved to ${latitude}, ${longitude}`);
             
             // Normalize ID for comparison
             const targetId = userId.toString();

             // Update in Connections
             const connUser = state.nearbyConnections.find(u => u._id.toString() === targetId)
             if(connUser){
                 console.log(`Updating connection user: ${connUser.username}`);
                 connUser.location = {
                     ...connUser.location,
                     coordinates: [longitude, latitude]
                 }
             }

             // Update in Suggested
             const suggUser = state.nearbySuggested.find(u => u._id.toString() === targetId)
             if(suggUser){
                 console.log(`Updating suggested user: ${suggUser.username}`);
                 suggUser.location = {
                     ...suggUser.location,
                     coordinates: [longitude, latitude]
                 }
             }
         },
         updateUserStatus:(state,action)=>{
             const {userId, status} = action.payload
             const targetId = userId.toString()
             const isOnline = status === "online"

             const connUser = state.nearbyConnections.find(u => u._id.toString() === targetId)
             if(connUser) connUser.isOnline = isOnline

             const suggUser = state.nearbySuggested.find(u => u._id.toString() === targetId)
             if(suggUser) suggUser.isOnline = isOnline
         }
     }
})

export const {setNearbyUsers,setLoading,setError, setCurrentUserLocation, updateUserLocation, updateUserStatus}=locationSlice.actions
export default locationSlice.reducer