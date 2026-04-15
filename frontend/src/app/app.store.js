import { configureStore } from "@reduxjs/toolkit";
import authReducer from '../features/auth/auth.slice'
import postReducer from '../features/post/post.slice'
import searchReducer from "../features/search/search.slice";
import profileReducer from "../features/profile/profile.slice";
import notificationReducer from "../features/notification/notification.slice";
import chatReducer from "../features/chat/chat.slice";
import commentReducer from "../features/comment/comment.slice";
import locationReducer from "../features/nearest-user/location.slice";
export const store = configureStore({
    reducer: {
        auth: authReducer,
        post: postReducer,
        search: searchReducer,
        profile: profileReducer,
        notification: notificationReducer,
        chat: chatReducer,
        comment: commentReducer,
        location: locationReducer
    }
})