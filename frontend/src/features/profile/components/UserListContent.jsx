import React, { useState } from 'react'
import { Search } from 'lucide-react'
import { useNavigate } from 'react-router'

const UserListContent = ({ users, type, onClose }) => {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()
  const defaultAvatar = "https://ik.imagekit.io/yhpyhjdvf/auth/vector-flat-illustration-grayscale-avatar-user-profile-person-icon-gender-neutral-silhouette-profile-picture-suitable-social-media-profiles-icons-screensavers-as-templatex9xa_719432-2210.avif"

  const filteredUsers = users?.filter(user => 
    user.username.toLowerCase().includes(query.toLowerCase())
  )

  const handleUserClick = (username) => {
    onClose()
    navigate(`/profile/${username}`)
  }

  return (
    <div className="flex flex-col h-full bg-neutral-900">
      {/* Search Bar */}
      <div className="px-4 py-3 sticky top-0 z-10 bg-neutral-900 border-b border-neutral-800">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500" size={16} />
          <input
            type="text"
            placeholder="Search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-neutral-800 rounded-lg py-1.5 pl-10 pr-4 text-sm outline-none focus:ring-1 focus:ring-neutral-700 transition-all placeholder:text-neutral-500"
          />
        </div>
      </div>

      {/* List */}
      <div className="flex-1 overflow-y-auto max-h-[400px]">
        {filteredUsers?.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-neutral-500 gap-2">
            <p className="text-sm font-medium">No results found.</p>
          </div>
        ) : (
          <div className="py-1">
            {filteredUsers?.map((user) => (
              <div 
                key={user._id}
                className="flex items-center justify-between gap-3 px-4 py-3 hover:bg-neutral-800/30 transition-colors"
              >
                <div 
                    onClick={() => handleUserClick(user.username)}
                    className="flex items-center gap-3 flex-1 overflow-hidden cursor-pointer"
                >
                    <div className="w-10 h-10 rounded-full overflow-hidden border border-neutral-800 flex-shrink-0">
                        <img
                            src={user.profileImage || defaultAvatar}
                            alt={user.username}
                            className="w-full h-full object-cover"
                        />
                    </div>
                    <div className="overflow-hidden">
                        <p className="text-sm font-bold truncate text-white">{user.username}</p>
                        <p className="text-xs text-neutral-500 truncate">{user.bio || ""}</p>
                    </div>
                </div>

                <div className="flex-shrink-0">
                    <button 
                         onClick={() => handleUserClick(user.username)}
                        className="px-4 py-1.5 bg-neutral-800 hover:bg-neutral-700 rounded-lg text-xs font-bold transition-all border border-neutral-800"
                    >
                        View
                    </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default UserListContent
