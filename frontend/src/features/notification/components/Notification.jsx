import React, { useEffect, useState } from 'react'
import { X, UserPlus, Heart, MessageCircle, Mail } from 'lucide-react'
import { useSelector } from 'react-redux'
import { useNotification } from '../hooks/useNotification'
import { useProfile } from '../../profile/hooks/useprofile'
import { useNavigate } from 'react-router'

const PROFILE_IMAGE_PLACEHOLDER = "https://ik.imagekit.io/yhpyhjdvf/auth/vector-flat-illustration-grayscale-avatar-user-profile-person-icon-gender-neutral-silhouette-profile-picture-suitable-social-media-profiles-icons-screensavers-as-templatex9xa_719432-2210.avif"

const formatTimeAgo = (timestamp) => {
  const seconds = Math.floor((new Date() - new Date(timestamp)) / 1000)
  if (seconds < 60) return "just now"
  const minutes = Math.floor(seconds / 60)
  if (minutes < 60) return `${minutes}m`
  const hours = Math.floor(minutes / 60)
  if (hours < 24) return `${hours}h`
  const days = Math.floor(hours / 24)
  if (days < 7) return `${days}d`
  if (days < 30) return `${Math.floor(days / 7)}w`
  return `${Math.floor(days / 30)}mo`
}

const getNotificationMessage = (type) => {
  switch (type) {
    case 'follow': return 'started following you.'
    case 'like': return 'liked your post.'
    case 'comment': return 'commented on your post.'
    case 'message': return 'sent you a message.'
    default: return 'sent a notification.'
  }
}

const NotificationItem = ({ notification, onClose, onRefresh }) => {
  const navigate = useNavigate()
  const { handleFollowUser, handleUnfollowUser } = useProfile()
  const [actionLoading, setActionLoading] = useState(false)
  
  const handleItemClick = () => {
    onClose()
    navigate(`/profile/${notification.sender}`)
  }

  const handleActionButtonClick = async (e) => {
    e.stopPropagation() // Prevent parent navigation
    if (actionLoading) return

    try {
      setActionLoading(true)
      if (notification.isFollowing) {
        await handleUnfollowUser(notification.sender)
      } else {
        await handleFollowUser(notification.sender)
      }
      onRefresh() // Refresh notifications to update button state
    } catch (error) {
      console.error("Action failed:", error)
    } finally {
      setActionLoading(false)
    }
  }

  return (
    <div 
      onClick={handleItemClick}
      className="flex items-center gap-3 p-3 hover:bg-neutral-900 rounded-xl cursor-pointer transition-colors group"
    >
      <div className="relative shrink-0">
        <div className="w-11 h-11 rounded-full overflow-hidden border border-neutral-800">
          <img
            src={notification.senderProfileImage || PROFILE_IMAGE_PLACEHOLDER}
            alt={notification.sender}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute -bottom-1 -right-1 p-1 bg-black rounded-full text-xs">
          {notification.type === 'like' && <Heart size={12} className="text-red-500 fill-red-500" />}
          {notification.type === 'follow' && <UserPlus size={12} className="text-blue-500" />}
          {notification.type === 'comment' && <MessageCircle size={12} className="text-green-500" />}
          {notification.type === 'message' && <Mail size={12} className="text-yellow-500" />}
        </div>
      </div>

      <div className="flex-1 min-w-0">
        <p className="text-sm text-white leading-tight">
          <span className="font-bold hover:underline">{notification.sender}</span>{' '}
          <span className="text-neutral-300">{getNotificationMessage(notification.type)}</span>{' '}
          <span className="text-neutral-500 text-xs">{formatTimeAgo(notification.createdAt)}</span>
        </p>
      </div>

      {notification.type === 'follow' && (
        <button 
          onClick={handleActionButtonClick}
          disabled={actionLoading}
          className={`text-xs font-bold px-4 py-1.5 rounded-lg transition-colors shrink-0 border ${
            notification.isFollowing 
              ? 'bg-neutral-800 text-white border-neutral-700 hover:bg-neutral-700' 
              : 'bg-blue-500 text-white border-blue-500 hover:bg-blue-600'
          } ${actionLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
        >
          {actionLoading ? '...' : (notification.isFollowing ? 'Following' : 'Follow Back')}
        </button>
      )}
    </div>
  )
}

const Notification = ({ isOpen, onClose }) => {
  const [filter, setFilter] = useState('all')
  const { notifications, loading } = useSelector(state => state.notification)
  const { handleGetNotifications } = useNotification()

  useEffect(() => {
    if (isOpen) {
      handleGetNotifications()
    }
  }, [isOpen])

  const groupNotifications = (items) => {
    const sorted = [...items].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    
    const groups = {
      today: [],
      yesterday: [],
      thisWeek: [],
      thisMonth: [],
      earlier: []
    }

    const now = new Date()
    const todayStr = now.toDateString()
    const yesterday = new Date(now)
    yesterday.setDate(now.getDate() - 1)
    const yesterdayStr = yesterday.toDateString()
    const oneWeekAgo = new Date(now)
    oneWeekAgo.setDate(now.getDate() - 7)
    const oneMonthAgo = new Date(now)
    oneMonthAgo.setDate(now.getDate() - 30)

    sorted.forEach(notif => {
      const created = new Date(notif.createdAt)
      const createdStr = created.toDateString()

      if (createdStr === todayStr) groups.today.push(notif)
      else if (createdStr === yesterdayStr) groups.yesterday.push(notif)
      else if (created > oneWeekAgo) groups.thisWeek.push(notif)
      else if (created > oneMonthAgo) groups.thisMonth.push(notif)
      else groups.earlier.push(notif)
    })

    return groups
  }

  const filteredItems = filter === 'all' 
    ? notifications 
    : notifications.filter(n => n.type === 'comment' || n.type === 'like')

  const grouped = groupNotifications(filteredItems)

  if (!isOpen) return null

  return (
    <div className="fixed top-0 left-[72px] h-screen bg-black border-r border-neutral-800 z-40 flex flex-col shadow-2xl w-[380px] text-white">
      {/* Header */}
      <div className="p-6 pb-2">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-2xl font-bold tracking-tight">Notifications</h2>
          <button
            onClick={onClose}
            className="p-1 hover:bg-neutral-800 rounded-full transition-colors text-neutral-400 hover:text-white"
          >
            <X size={24} />
          </button>
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-2 mb-4">
          {['all', 'interactions'].map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors ${
                filter === f
                  ? 'bg-white text-black'
                  : 'bg-neutral-900 text-neutral-400 hover:bg-neutral-800'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Notification List */}
      <div className="flex-1 overflow-y-auto custom-scrollbar px-3 pb-8">
        {loading && notifications.length === 0 ? (
           <div className="flex items-center justify-center py-20 grayscale opacity-20">
              <UserPlus size={40} className="animate-pulse" />
           </div>
        ) : notifications.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center px-10">
            <h3 className="text-neutral-500 font-medium mb-1">No notifications yet</h3>
            <p className="text-xs text-neutral-600">When someone interacts with you, it will appear here.</p>
          </div>
        ) : (
          Object.entries(grouped).map(([key, items]) => {
            if (items.length === 0) return null
            const titles = {
              today: 'Today',
              yesterday: 'Yesterday',
              thisWeek: 'This week',
              thisMonth: 'This month',
              earlier: 'Earlier'
            }
            return (
              <div key={key} className="mb-6">
                <h3 className="text-sm font-bold px-3 mb-2 text-neutral-400 tracking-wide">{titles[key]}</h3>
                <div className="space-y-1">
                  {items.map((n) => (
                    <NotificationItem 
                      key={n._id} 
                      notification={n} 
                      onClose={onClose} 
                      onRefresh={handleGetNotifications}
                    />
                  ))}
                </div>
              </div>
            )
          })
        )}
      </div>
    </div>
  )
}

export default Notification
