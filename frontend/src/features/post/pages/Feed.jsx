import React, { useEffect } from 'react'
import Post from '../components/Post'
import { usePost } from '../hooks/usePost'
import { useSelector } from 'react-redux'

const Feed = () => {
  const { feed, loading } = useSelector((state) => state.post)
  const { handleGetFeed, useSocketLikeUpdates } = usePost()

  useEffect(() => {
    handleGetFeed()
  }, [])

  useSocketLikeUpdates()

  if (loading || !feed) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="w-8 h-8 border-2 border-neutral-700 border-t-white rounded-full animate-spin" />
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-6 max-w-[470px] mx-auto">
      {feed?.map((post) => (
        <Post key={post._id} post={post} />
      ))}
    </div>
  )
}

export default Feed
