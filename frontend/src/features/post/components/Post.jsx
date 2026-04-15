import React, { useState } from 'react'
import { Heart, MessageCircle, Send, Bookmark } from 'lucide-react'
import { useNavigate } from 'react-router'
import { usePost } from '../hooks/usePost'

const PROFILE_IMAGE_PLACEHOLDER = "https://ik.imagekit.io/yhpyhjdvf/auth/vector-flat-illustration-grayscale-avatar-user-profile-person-icon-gender-neutral-silhouette-profile-picture-suitable-social-media-profiles-icons-screensavers-as-templatex9xa_719432-2210.avif"

const Post = ({ post, onCommentClick }) => {
  const { handleLikePost, handleUnlikePost } = usePost()
  const [showFullCaption, setShowFullCaption] = useState(false)
  const navigate = useNavigate()

  const caption = post.caption || ''
  const isLongCaption = caption.length > 80

  const goToProfile = (e) => {
    e.stopPropagation()
    if (post.user?.username) navigate(`/profile/${post.user.username}`)
  }

  return (
    <div className="border-b border-neutral-800 pb-4">
      {/* Post Header - Profile Image & Username */}
      <div className="flex items-center gap-3 py-3">
        <div
          onClick={goToProfile}
          className="w-9 h-9 rounded-full overflow-hidden bg-neutral-800 shrink-0 cursor-pointer"
        >
          <img
            src={post.user?.profileImage || PROFILE_IMAGE_PLACEHOLDER}
            alt={post.user?.username}
            className="w-full h-full object-cover"
          />
        </div>
        <span
          onClick={goToProfile}
          className="text-sm font-semibold text-white cursor-pointer hover:opacity-70 transition-opacity"
        >
          {post.user?.username}
        </span>
      </div>

      {/* Post Image */}
      <div className="rounded overflow-hidden bg-neutral-900">
        <img
          src={post.imgUrl}
          alt="post"
          className="w-full object-cover"
        />
      </div>

      {/* Action Buttons */}
      <div className="flex items-center justify-between pt-3 px-1">
        <div className="flex items-center gap-4">
          {/* Like */}
          <button
            onClick={() =>
              post.isLiked
                ? handleUnlikePost(post._id)
                : handleLikePost(post._id)
            }
            className="flex items-center gap-1.5 group"
          >
            <Heart
              size={22}
              className={`transition-colors ${post.isLiked
                  ? 'fill-red-500 text-red-500'
                  : 'text-white group-hover:text-neutral-400'
                }`}
            />
            <span className="text-xs text-neutral-400">
              {post.likesCount ?? 0}
            </span>
          </button>

          {/* Comment */}
          <button
            onClick={() => onCommentClick?.(post)}
            className="flex items-center gap-1.5 group"
          >
            <MessageCircle
              size={22}
              className="text-white group-hover:text-neutral-400 transition-colors"
            />
            <span className="text-xs text-neutral-400">
              {post.commentsCount ?? 0}
            </span>
          </button>

          {/* Share */}
          <button className="flex items-center gap-1.5 group">
            <Send
              size={20}
              className="text-white group-hover:text-neutral-400 transition-colors"
            />
            <span className="text-xs text-neutral-400">
              {post.sharesCount ?? 0}
            </span>
          </button>
        </div>

        {/* Bookmark */}
        <button className="group">
          <Bookmark
            size={22}
            className="text-white group-hover:text-neutral-400 transition-colors"
          />
        </button>
      </div>

      {/* Caption with more/less toggle */}
      {caption && (
        <div className="px-1 pt-2 text-sm break-words overflow-hidden" style={{ overflowWrap: 'anywhere' }}>
          <span
            onClick={goToProfile}
            className="font-semibold text-white mr-1.5 cursor-pointer hover:opacity-70 transition-opacity"
          >
            {post.user?.username}
          </span>
          <span className="text-neutral-300">
            {isLongCaption && !showFullCaption
              ? caption.slice(0, 80) + '...'
              : caption}
          </span>
          {isLongCaption && (
            <button
              onClick={() => setShowFullCaption(!showFullCaption)}
              className="text-neutral-500 hover:text-neutral-300 text-sm ml-1 transition-colors"
            >
              {showFullCaption ? 'less' : 'more'}
            </button>
          )}
        </div>
      )}
    </div>
  )
}

export default Post
