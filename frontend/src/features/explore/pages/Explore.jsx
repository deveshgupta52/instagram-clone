import React, { useState, useEffect } from 'react'
import { Search, Loader2, Heart, Grid } from 'lucide-react'
import Sidebar from '../../shared/components/Sidebar'
import { getFeed } from '../../post/services/post.api'
import Modal from '../../shared/components/Modal'
import PostDetailContent from '../../profile/components/PostDetailContent'

const Explore = () => {
  const [searchQuery, setSearchQuery] = useState('')
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [modalOpen, setModalOpen] = useState(false)
  const [activePost, setActivePost] = useState(null)

  useEffect(() => {
    const fetchExplorePosts = async () => {
      try {
        setLoading(true)
        const data = await getFeed()
        setPosts(data.posts || [])
      } catch (error) {
        console.error("Failed to fetch explore posts:", error)
      } finally {
        setLoading(false)
      }
    }
    fetchExplorePosts()
  }, [])

  const filteredPosts = posts.filter(post => 
    post.caption?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    post.user?.username?.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const openPostModal = (post) => {
    setActivePost(post)
    setModalOpen(true)
  }

  const closeModal = () => {
    setModalOpen(false)
    setActivePost(null)
  }

  return (
    <div className="flex min-h-screen bg-black overflow-x-hidden">
      <Sidebar />
      
      {/* Post Detail Modal */}
      <Modal 
        isOpen={modalOpen} 
        onClose={closeModal} 
        maxWidth="max-w-4xl"
      >
        {activePost && <PostDetailContent post={activePost} user={activePost.user} />}
      </Modal>

      <main className="flex-1 ml-[72px] p-6 text-white overflow-y-auto">
        {/* Search Bar */}
        <div className="max-w-xl mx-auto mb-10">
          <div className="relative">
            <input
              type="text"
              placeholder="Search posts or creators"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-neutral-900 border border-neutral-800 rounded-2xl px-5 py-3 pl-11 text-sm focus:ring-1 focus:ring-neutral-700 outline-none placeholder:text-neutral-600 transition-all font-medium"
            />
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-600" size={18} />
          </div>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-40">
            <Loader2 className="animate-spin text-neutral-700" size={40} />
          </div>
        ) : filteredPosts.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-40 text-neutral-500 gap-4">
             <Grid size={48} className="opacity-10" />
             <p className="text-lg">No posts matching "{searchQuery}"</p>
          </div>
        ) : (
          <div className="max-w-6xl mx-auto">
            <div className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
              {filteredPosts.map((post) => (
                <div
                  key={post._id}
                  onClick={() => openPostModal(post)}
                  className="relative break-inside-avoid rounded-xl overflow-hidden cursor-pointer group bg-neutral-900 border border-neutral-800/50"
                >
                  <img
                    src={post.imgUrl}
                    alt={post.caption}
                    className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-6">
                    <div className="flex items-center gap-2 text-white font-bold">
                      <Heart size={20} fill="currentColor" />
                      <span>{post.likesCount || 0}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  )
}

export default Explore
