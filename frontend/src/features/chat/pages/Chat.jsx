import React, { useRef, useState } from 'react'
import { Search, ChevronLeft, ChevronRight, Edit, Phone, Video, Info } from 'lucide-react'
import Sidebar from '../../shared/components/Sidebar'

const PROFILE_IMAGE_PLACEHOLDER = "https://ik.imagekit.io/yhpyhjdvf/auth/vector-flat-illustration-grayscale-avatar-user-profile-person-icon-gender-neutral-silhouette-profile-picture-suitable-social-media-profiles-icons-screensavers-as-templatex9xa_719432-2210.avif"

const Chat = () => {
  const [searchQuery, setSearchQuery] = useState('')
  const scrollRef = useRef(null)

  // Dummy nearby users for horizontal scroll
  const nearbyUsers = [
    { id: 1, username: 'akshdeep', distance: '500m', profileImage: '' },
    { id: 2, username: 'mannan_8', distance: '600m', profileImage: '' },
    { id: 3, username: 'rajdeep_singh', distance: '1.2km', profileImage: '' },
    { id: 4, username: 'vridhikashyap', distance: '800m', profileImage: '' },
    { id: 5, username: 'faraz.dev', distance: '1.5km', profileImage: '' },
    { id: 6, username: 'epa._.03', distance: '2km', profileImage: '' },
    { id: 7, username: 'shayari', distance: '3km', profileImage: '' },
    { id: 8, username: 'lll.xo', distance: '450m', profileImage: '' },
  ]

  // Dummy recent conversations
  const conversations = [
    { id: 1, username: 'Akshdeep', lastMessage: 'Akshdeep sent an attachment.', time: '3h', profileImage: '', unread: false },
    { id: 2, username: 'ਅੱਸ਼ੂ ਪੱਛੜ', lastMessage: 'You: Smjha har reel pr like kr rkha tha tune', time: '3h', profileImage: '', unread: false },
    { id: 3, username: 'ادمان صدیقی', lastMessage: 'You sent an attachment.', time: '9h', profileImage: '', unread: false },
    { id: 4, username: 'DEVESH GUPTA', lastMessage: '3 new messages', time: '1d', profileImage: '', unread: true },
    { id: 5, username: 'artistdevesh', lastMessage: 'Sent a reel', time: '2d', profileImage: '', unread: false },
    { id: 6, username: 'rajdeep_singh', lastMessage: 'Haha nice one 😂', time: '3d', profileImage: '', unread: false },
  ]

  const scroll = (direction) => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current
      const scrollTo = direction === 'left'
        ? scrollLeft - clientWidth / 2
        : scrollLeft + clientWidth / 2
      scrollRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' })
    }
  }

  return (
    <div className="flex min-h-screen bg-black overflow-x-hidden">
      <Sidebar />
      <main className="flex-1 ml-[72px] flex text-white">
        {/* Left Panel - Chat List */}
        <div className="w-[350px] border-r border-neutral-800 flex flex-col h-screen">
          {/* Header */}
          <div className="p-5 pb-3 flex items-center justify-between">
            <h2 className="text-xl font-bold">artistdevesh</h2>
            <button className="hover:bg-neutral-800 p-2 rounded-full transition-colors">
              <Edit size={20} />
            </button>
          </div>

          {/* Search Bar */}
          <div className="px-4 pb-3">
            <div className="relative">
              <input
                type="text"
                placeholder="Search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-neutral-900 border-none rounded-lg px-4 py-2 pl-10 text-sm focus:ring-1 focus:ring-neutral-700 outline-none placeholder:text-neutral-500"
              />
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500" size={16} />
            </div>
          </div>

          {/* Horizontal Scroll - Nearby Users */}
          <div className="relative group/scroll px-2 py-3 border-b border-neutral-800">
            {/* Left Button */}
            <button
              onClick={() => scroll('left')}
              className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-black/70 backdrop-blur-md border border-neutral-800 p-1 rounded-full text-white opacity-0 group-hover/scroll:opacity-100 transition-opacity"
            >
              <ChevronLeft size={16} />
            </button>

            {/* Right Button */}
            <button
              onClick={() => scroll('right')}
              className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-black/70 backdrop-blur-md border border-neutral-800 p-1 rounded-full text-white opacity-0 group-hover/scroll:opacity-100 transition-opacity"
            >
              <ChevronRight size={16} />
            </button>

            <div
              ref={scrollRef}
              className="flex gap-4 overflow-x-auto px-2"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              <style dangerouslySetInnerHTML={{ __html: `div::-webkit-scrollbar { display: none; }` }} />

              {nearbyUsers.map((user) => (
                <div key={user.id} className="flex flex-col items-center gap-1.5 min-w-[64px] cursor-pointer group/item">
                  <div className="w-14 h-14 rounded-full overflow-hidden bg-neutral-800 group-hover/item:ring-2 group-hover/item:ring-neutral-600 transition-all">
                    <img
                      src={user.profileImage || PROFILE_IMAGE_PLACEHOLDER}
                      alt={user.username}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <p className="text-[10px] font-medium text-white truncate max-w-[64px] text-center">
                    {user.username}
                  </p>
                  <p className="text-[9px] text-neutral-500 -mt-1">
                    {user.distance}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Messages Header */}
          <div className="flex items-center justify-between px-5 py-3">
            <span className="text-base font-bold">Messages</span>
            <button className="text-sm font-bold text-blue-400 hover:text-white transition-colors">
              Requests (2)
            </button>
          </div>

          {/* Conversation List */}
          <div className="flex-1 overflow-y-auto custom-scrollbar">
            {conversations.map((convo) => (
              <div
                key={convo.id}
                className="flex items-center gap-3 px-5 py-3 hover:bg-neutral-900 cursor-pointer transition-colors"
              >
                <div className="w-12 h-12 rounded-full overflow-hidden bg-neutral-800 shrink-0">
                  <img
                    src={convo.profileImage || PROFILE_IMAGE_PLACEHOLDER}
                    alt={convo.username}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className={`text-sm truncate ${convo.unread ? 'font-bold text-white' : 'text-white'}`}>
                    {convo.username}
                  </p>
                  <p className={`text-xs truncate ${convo.unread ? 'font-semibold text-white' : 'text-neutral-500'}`}>
                    {convo.lastMessage} · {convo.time}
                  </p>
                </div>
                {convo.unread && (
                  <div className="w-2 h-2 rounded-full bg-blue-500 shrink-0" />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Right Panel - Empty State / Chat Window */}
        <div className="flex-1 flex flex-col items-center justify-center gap-3">
          <div className="w-24 h-24 rounded-full border-2 border-white flex items-center justify-center">
            <MessageCircleIcon size={44} />
          </div>
          <h3 className="text-xl font-semibold">Your messages</h3>
          <p className="text-sm text-neutral-500">Send a message to start a chat.</p>
          <button className="mt-2 bg-blue-500 hover:bg-blue-600 text-white text-sm font-semibold px-5 py-2 rounded-lg transition-colors">
            Send message
          </button>
        </div>
      </main>
    </div>
  )
}

// Simple message circle icon for the empty state
const MessageCircleIcon = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
  </svg>
)

export default Chat
