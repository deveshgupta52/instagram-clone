import { configureStore } from "@reduxjs/toolkit";
import authReducer from '../features/auth/auth.slice'
import postReducer from '../features/post/post.slice'
import searchReducer from "../features/search/search.slice";
import profileReducer from "../features/profile/profile.slice";
import notificationReducer from "../features/notification/notification.slice";
export const store=configureStore({
    reducer:{
        auth:authReducer,
        post:postReducer,
        search:searchReducer,
        profile:profileReducer,
        notification:notificationReducer
    }
})