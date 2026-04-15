import { createBrowserRouter } from 'react-router'
import Login from '../features/auth/pages/Login'
import Register from '../features/auth/pages/Register'
import Feed from '../features/post/pages/Feed'
import CreatePost from '../features/post/pages/CreatePost'
import Dashboard from '../features/shared/components/Dashboard'
import Profile from '../features/profile/pages/Profile'
import EditProfile from '../features/profile/pages/EditProfile'
import Protected from '../features/auth/components/Protected'
import Chat from '../features/chat/pages/Chat'
import Explore from '../features/explore/pages/Explore'
import NearbyUsersPage from '../features/nearest-user/pages/NearbyUsersPage'
import MainLayout from '../features/shared/components/MainLayout'


export const router = createBrowserRouter([
    {
        path: "/login",
        element: <Login />
    },
    {
        path: "/register",
        element: <Register />
    },
    {
        path: '/',
        element: <Protected><MainLayout /></Protected>,
        children: [
            {
                index: true,
                element: <Dashboard />
            },
            {
                path: 'create-post',
                element: <CreatePost />
            },
            {
                path: 'profile/:username',
                element: <Profile />
            },
            {
                path: 'edit-profile',
                element: <EditProfile />
            },
            {
                path: 'messages',
                element: <Chat />
            },
            {
                path: 'explore',
                element: <Explore />
            },
            {
                path: 'nearby-users',
                element: <NearbyUsersPage />
            }
        ]
    }
])