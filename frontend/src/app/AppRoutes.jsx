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


export const router = createBrowserRouter([
    {
        path: '/',
        element: <Protected><Dashboard /></Protected>
    },
    {
        path: "/login",
        element: <Login />
    },
    {
        path: "/register",
        element: <Register />
    },
    {
        path: '/create-post',
        element: <Protected><CreatePost /></Protected>
    },
    {
        path: '/profile/:username',
        element: <Protected><Profile /></Protected>
    },
    {
        path: '/edit-profile',
        element: <Protected><EditProfile /></Protected>
    },
    {
        path: '/messages',
        element: <Protected><Chat /></Protected>
    },
    {
        path: '/explore',
        element: <Protected><Explore /></Protected>
    }
])