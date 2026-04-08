import { getUserProfile, editProfile, getFollowers, getFollowing, followUser, unfollowUser } from '../services/profile.api'
import { setProfile, setLoading, setError, setFollowers, setFollowing } from '../profile.slice'
import { useDispatch } from 'react-redux'

export const useProfile = () => {
    const dispatch = useDispatch()

    const handleGetProfile = async (username) => {
        try {
            dispatch(setLoading(true))
            const data = await getUserProfile(username)
            dispatch(setProfile(data))
        } catch (error) {
            dispatch(setError(error.message))
        } finally {
            dispatch(setLoading(false))
        }
    }

    const handleEditProfile = async (formData) => {
        try {
            dispatch(setLoading(true))
            const data = await editProfile(formData)
            dispatch(setProfile(data))
        } catch (error) {
            dispatch(setError(error.message))
        } finally {
            dispatch(setLoading(false))
        }
    }

    const handleGetFollowers = async (username) => {
        try {
            const data = await getFollowers(username)
            dispatch(setFollowers(data.users))
        } catch (error) {
            dispatch(setError(error.message))
        }
    }

    const handleGetFollowing = async (username) => {
        try {
            const data = await getFollowing(username)
            dispatch(setFollowing(data.users))
        } catch (error) {
            dispatch(setError(error.message))
        }
    }

    const handleFollowUser = async (username) => {
        try {
            dispatch(setLoading(true))
            const data = await followUser(username)
            return data
        } catch (error) {
            dispatch(setError(error.message))
        } finally {
            dispatch(setLoading(false))
        }
    }

    const handleUnfollowUser = async (username) => {
        try {
            dispatch(setLoading(true))
            const data = await unfollowUser(username)
            return data
        } catch (error) {
            dispatch(setError(error.message))
        } finally {
            dispatch(setLoading(false))
        }
    }

    return { handleGetProfile, handleEditProfile, handleGetFollowers, handleGetFollowing, handleFollowUser, handleUnfollowUser }
}