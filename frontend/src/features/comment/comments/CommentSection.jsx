import { Heart } from 'lucide-react'
import React from 'react'
import formatTimeAgo from '../../utils/formatTime'

const CommentSection = ({ comments, handleReply }) => {

  // 🔥 STEP 1: Create repliesMap
  const repliesMap = {}

  comments.forEach(comment => {
    if (comment.parentId) {
      if (!repliesMap[comment.parentId]) {
        repliesMap[comment.parentId] = []
      }
      repliesMap[comment.parentId].push(comment)
    }
  })

  // 🔥 STEP 2: Get root comments
  const rootComments = comments.filter(c => c.parentId === null)

  // 🔥 STEP 3: Recursive function
  const renderComments = (commentList, level = 0) => {
    return commentList.map((comment) => (
      <div key={comment._id} style={{ marginLeft: level * 20 }}>

        <div className='flex gap-2'>
          <div className='w-8 h-8 mt-1 rounded-full overflow-hidden border border-neutral-800'>
            <img
              className='w-full h-full object-cover'
              src={comment.userId.profileImage}
              alt=""
            />
          </div>

          <div className='flex flex-col gap-2 w-full'>
            <div className='flex items-center justify-between w-full gap-2'>
              
              <div className='flex items-center gap-2'>
                <span className='text-sm font-bold text-white'>
                  {comment.userId.username}
                </span>
                <p className='text-sm text-white'>{comment.content}</p>
              </div>

              <div className='flex items-center gap-1'>
                <Heart size={12} />
                <span className='text-xs text-neutral-500'>
                  {comment.likesCount}
                </span>
              </div>

            </div>

            <div className='flex items-center gap-2'>
              <span className='text-xs text-neutral-500'>
                {formatTimeAgo(comment.createdAt)}
              </span>

              <span
                onClick={() => handleReply(comment)}
                className='text-xs text-neutral-500 cursor-pointer'
              >
                reply
              </span>
            </div>
          </div>
        </div>

        {/* 🔥 STEP 4: Render replies */}
        {repliesMap[comment._id] &&
          renderComments(repliesMap[comment._id], level + 1)
        }

      </div>
    ))
  }

  return (

    console.log(rootComments,repliesMap,comments),
    <div className='w-full h-full flex flex-col gap-2'>
      
      {/* 🔥 IMPORTANT CHANGE */}
      {renderComments(rootComments)}

    </div>
  )
}

export default CommentSection