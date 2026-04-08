import React from 'react'
import { Heart, MessageCircle, Send, Bookmark } from 'lucide-react'

const PostDetailContent = ({ post, user }) => {
  const defaultAvatar = "https://ik.imagekit.io/yhpyhjdvf/auth/vector-flat-illustration-grayscale-avatar-user-profile-person-icon-gender-neutral-silhouette-profile-picture-suitable-social-media-profiles-icons-screensavers-as-templatex9xa_719432-2210.avif"

  return (
    <div className="flex flex-col md:flex-row h-full max-h-[85vh] md:max-h-[80vh] bg-black">
      {/* Left Side: Image */}
      <div className="flex-[1.5] bg-black flex items-center justify-center border-r border-neutral-900 overflow-hidden min-h-[300px] md:min-h-0">
        <img
          src={post.imgUrl}
          alt="Post"
          className="w-full h-full object-contain"
        />
      </div>

      {/* Right Side: Details */}
      <div className="flex-1 flex flex-col bg-black min-w-[320px]">
        {/* Header */}
        <div className="flex items-center gap-3 p-4 border-b border-neutral-900">
          <div className="w-8 h-8 rounded-full overflow-hidden border border-neutral-800">
            <img
              src={user?.profileImage || defaultAvatar}
              alt={user?.username}
              className="w-full h-full object-cover"
            />
          </div>
          <span className="text-sm font-bold text-white tracking-wide">{user?.username}</span>
        </div>

        {/* Caption & Comments Area */}
        <div className="flex-1 overflow-y-auto p-4 custom-scrollbar">
          <div className="flex gap-3 mb-6">
            <div className="w-8 h-8 rounded-full overflow-hidden border border-neutral-800 flex-shrink-0">
              <img
                src={user?.profileImage || defaultAvatar}
                alt={user?.username}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="text-sm leading-relaxed overflow-hidden">
              <span className="font-bold mr-2 text-white">{user?.username}</span>
              <span className="text-neutral-300 whitespace-pre-wrap">{post.caption || "No caption."}</span>
              <p className="text-[10px] text-neutral-500 uppercase mt-4 tracking-wider">
                {new Date(post.createdAt || Date.now()).toLocaleDateString('en-US', {
                    month: 'long',
                    day: 'numeric',
                    year: 'numeric'
                })}
              </p>
            </div>
          </div>
          
          {/* Detailed comments could be added here later */}
          <div className="flex items-center justify-center py-10 opacity-20">
             <MessageCircle size={40} />
          </div>
        </div>

        {/* Footer: Actions & Stats */}
        <div className="p-4 border-t border-neutral-900 bg-neutral-950/40">
          <div className="flex items-center justify-between mb-4 text-white">
            <div className="flex items-center gap-4">
              <Heart className="hover:text-neutral-500 cursor-pointer transition-colors" size={24} />
              <MessageCircle className="hover:text-neutral-500 cursor-pointer transition-colors" size={24} />
              <Send className="hover:text-neutral-500 cursor-pointer transition-colors" size={24} />
            </div>
            <Bookmark className="hover:text-neutral-500 cursor-pointer transition-colors" size={24} />
          </div>
          <p className="text-sm font-bold text-white transition-all">
            {post.likesCount || 0} likes
          </p>
        </div>
      </div>
    </div>
  )
}

export default PostDetailContent
