import React, { useState, useEffect } from 'react'
import CommentSection from '../../comment/comments/CommentSection'
import { useComment } from '../../comment/hooks/useComment'
import { useSelector } from 'react-redux'
import { getSocket } from '../../shared/services/socket.service'
import { useCommentSocket } from '../../comment/hooks/useCommentSocket'

const PostDetailContent = ({ post, user }) => {
  const defaultAvatar = "https://ik.imagekit.io/yhpyhjdvf/auth/vector-flat-illustration-grayscale-avatar-user-profile-person-icon-gender-neutral-silhouette-profile-picture-suitable-social-media-profiles-icons-screensavers-as-templatex9xa_719432-2210.avif"
  const { handleCreateComment, handleGetComments } = useComment()
  const { comments } = useSelector((state) => state.comment)
  const [comment, setComment] = useState("")
  const [replyTo, setReplyTo] = useState(null)

  useEffect(() => {
    const socket = getSocket()
    socket.emit("joinPostRoom", post._id)
    return () => {
      socket.emit("leavePostRoom", post._id)
    }
  }, [])

  useCommentSocket()
  const handleComment = async () => {
    try {
      console.log(post._id, comment)
      await handleCreateComment(post._id, comment, replyTo)
      setComment("")
      setReplyTo(null)
    } catch (err) {
      console.log(err)
    }
  }

  const handleReply = (comment) => {
    if (!comment) return
    setComment(`@${comment?.userId?.username} `)
    setReplyTo(comment._id)

  }


  useEffect(() => {
    handleGetComments(post._id)
  }, [post._id])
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
      <div className="flex-1 flex flex-col bg-black min-w-[320px] overflow-hidden">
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

          <div className="py-2">
            <CommentSection comments={comments} handleReply={handleReply} />
          </div>
        </div>

        <div className='flex items-center gap-2 border-t border-neutral-800'>
          <textarea value={comment} onChange={(e) => setComment(e.target.value)} placeholder='Add a comment' className='w-full resize-none bg-transparent outline-none px-4 py-2 text-white' />
          <button onClick={handleComment} className='text-white px-4'>Post</button>
        </div>
      </div>
    </div>
  )
}

export default PostDetailContent
