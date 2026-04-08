import React, { useState, useEffect } from 'react'
import { useSelector } from 'react-redux'
import { useParams, useNavigate } from 'react-router'
import Sidebar from '../../shared/components/Sidebar'
import { Grid, Edit3, UserPlus, UserCheck, Clock, Loader2, Heart } from 'lucide-react'
import { useProfile } from '../hooks/useprofile'
import Modal from '../../shared/components/Modal'
import UserListContent from '../components/UserListContent'
import PostDetailContent from '../components/PostDetailContent'

const Profile = () => {
  const { username } = useParams()
  const navigate = useNavigate()
  const { handleGetProfile, handleGetFollowers, handleGetFollowing, handleFollowUser, handleUnfollowUser } = useProfile()
  
  const { profile, loading, followers, following } = useSelector((state) => state.profile)
  
  const [modalType, setModalType] = useState(null) // 'FOLLOWERS', 'FOLLOWING', 'POST_DETAIL'
  const [activePost, setActivePost] = useState(null)

  const defaultAvatar = "https://ik.imagekit.io/yhpyhjdvf/auth/vector-flat-illustration-grayscale-avatar-user-profile-person-icon-gender-neutral-silhouette-profile-picture-suitable-social-media-profiles-icons-screensavers-as-templatex9xa_719432-2210.avif"
  
  const displayUser = profile?.user
  const displayPosts = profile?.posts
  const isOwnProfile = profile?.isOwnProfile
  const isFollowing = profile?.isFollowing
  const followStatus = profile?.followStatus
  const followersCount = profile?.followersCount
  const followingCount = profile?.followingCount
  const followLoading = profile?.followLoading

  useEffect(() => {
    handleGetProfile(username)
  }, [username])

  const openFollowersModal = () => {
    handleGetFollowers(username)
    setModalType('FOLLOWERS')
  }

  const handleFollow = async () => {
    await handleFollowUser(username)
    handleGetProfile(username)
  }

  const handleUnfollow = async () => {
    await handleUnfollowUser(username)
    handleGetProfile(username)
  }

  const openFollowingModal = () => {
    handleGetFollowing(username)
    setModalType('FOLLOWING')
  }

  const openPostModal = (post) => {
    setActivePost(post)
    setModalType('POST_DETAIL')
  }

  const closeModal = () => {
    setModalType(null)
    setActivePost(null)
  }

  if (loading && !displayUser) {
    return (
      <div className='flex min-h-screen bg-black text-white'>
        <Sidebar />
        <main className='flex-1 ml-[72px] flex items-center justify-center'>
          <Loader2 size={32} className="animate-spin text-neutral-500" />
        </main>
      </div>
    )
  }

  return (
    <div className='flex min-h-screen bg-black text-white'>
      <Sidebar />

      {/* Followers Modal */}
      <Modal 
        isOpen={modalType === 'FOLLOWERS'} 
        onClose={closeModal} 
        title="Followers"
      >
        <UserListContent 
          users={followers} 
          type="followers" 
          onClose={closeModal} 
        />
      </Modal>

      {/* Following Modal */}
      <Modal 
        isOpen={modalType === 'FOLLOWING'} 
        onClose={closeModal} 
        title="Following"
      >
        <UserListContent 
          users={following} 
          type="following" 
          onClose={closeModal} 
        />
      </Modal>

      {/* Post Detail Modal */}
      <Modal 
        isOpen={modalType === 'POST_DETAIL'} 
        onClose={closeModal} 
        maxWidth="max-w-4xl"
      >
        {activePost && <PostDetailContent post={activePost} user={displayUser} />}
      </Modal>

      <main className='flex-1 ml-[72px] flex flex-col items-center py-10 px-4 md:px-10 overflow-y-auto'>
        <div className="max-w-4xl w-full">

          {/* Profile Header */}
          <section className="flex flex-col md:flex-row items-center md:items-start gap-8 md:gap-20 mb-12 border-b border-neutral-800 pb-12">
            {/* Avatar */}
            <div className="relative group">
              <div className="w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden border-2 border-neutral-800 p-1 bg-neutral-900">
                <img
                  src={displayUser?.profileImage || defaultAvatar}
                  alt={displayUser?.username}
                  className="w-full h-full object-cover rounded-full"
                />
              </div>
            </div>

            {/* Info Section */}
            <div className="flex-1 flex flex-col gap-6 w-full text-center md:text-left">
              <div className="flex flex-col md:flex-row items-center gap-4">
                <h2 className="text-xl md:text-2xl font-semibold tracking-tight">{displayUser?.username}</h2>
                <div className="flex gap-2">
                  {isOwnProfile ? (
                    <button
                      onClick={() => navigate('/edit-profile')}
                      className="px-4 py-1.5 bg-neutral-800 hover:bg-neutral-700 rounded-lg text-sm font-semibold transition-colors flex items-center gap-2"
                    >
                      <Edit3 size={16} />
                      Edit profile
                    </button>
                  ) : (
                    <>
                      {isFollowing ? (
                        <button onClick={handleUnfollow} className="px-5 py-1.5 bg-neutral-800 hover:bg-neutral-700 rounded-lg text-sm font-semibold transition-colors flex items-center gap-2">
                          <UserCheck size={16} />
                          Following
                        </button>
                      ) : (
                        <button onClick={handleFollow} className="px-5 py-1.5 bg-blue-500 hover:bg-blue-600 rounded-lg text-sm font-semibold transition-colors flex items-center gap-2">
                          <UserPlus size={16} />
                          Follow
                        </button>
                      )}
                    </>
                  )}
                </div>
              </div>

              {/* Stats */}
              <div className="flex justify-center md:justify-start gap-8 text-sm md:text-base">
                <div><span className="font-bold">{displayPosts?.length || 0}</span> posts</div>
                <div 
                  onClick={openFollowersModal}
                  className="cursor-pointer hover:opacity-70 transition-opacity"
                >
                    <span className="font-bold">{followersCount || 0}</span> followers
                </div>
                <div 
                  onClick={openFollowingModal}
                  className="cursor-pointer hover:opacity-70 transition-opacity"
                >
                    <span className="font-bold">{followingCount || 0}</span> following
                </div>
              </div>

              {/* Bio */}
              <div className="space-y-1">
                <p className="text-sm md:text-base text-neutral-300 max-w-md whitespace-pre-wrap">
                  {displayUser?.bio || "No bio yet."}
                </p>
              </div>
            </div>
          </section>

          {/* Posts Section Tabs */}
          <div className="flex justify-center border-t border-neutral-800 -mt-12">
            <div className="flex items-center gap-2 py-4 border-t-2 border-white px-4 cursor-pointer">
              <Grid size={16} />
              <span className="text-[10px] md:text-xs font-bold uppercase tracking-widest">Posts</span>
            </div>
          </div>

          {/* Posts Grid */}
          <div className="grid grid-cols-3 gap-1 md:gap-4 mt-4 pb-10">
            {displayPosts?.length === 0 ? (
              <div className="col-span-3 text-center py-20 text-neutral-500">
                <Grid size={48} className="mx-auto mb-4 opacity-10" />
                <p className="text-lg">No posts yet</p>
              </div>
            ) : (
              displayPosts?.map((post) => (
                <div 
                  key={post._id} 
                  onClick={() => openPostModal(post)}
                  className="aspect-square relative group overflow-hidden bg-neutral-900 rounded-sm cursor-pointer"
                >
                  <img
                    src={post.imgUrl}
                    alt="Post"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-6">
                    <div className="flex items-center gap-2 text-white font-bold">
                      <Heart size={20} fill="currentColor" />
                      <span>{post.likesCount || 0}</span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </main>
    </div>
  )
}

export default Profile
