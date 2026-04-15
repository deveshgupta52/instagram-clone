import React, { useState, useEffect, useRef } from 'react'
import { X, Search as SearchIcon, Loader2, MapPin } from 'lucide-react'
import { useSearch } from '../hooks/useSearch'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router'
import { getDistance } from '../../utils/getDistance'

const SearchResultItem = ({ user, onClick, currentUserLocation }) => {
  // Calculate distance if both locations are available
  const distance = (() => {
    if (!currentUserLocation || !user.location?.coordinates) return null
    const [userLng, userLat] = user.location.coordinates
    return getDistance(
      currentUserLocation.latitude,
      currentUserLocation.longitude,
      userLat,
      userLng
    )
  })()

  return (
    <div
      onClick={() => onClick(user.username)}
      className="flex items-center gap-3 p-3 hover:bg-neutral-900 rounded-lg cursor-pointer transition-colors"
    >
      <div className="w-11 h-11 rounded-full overflow-hidden bg-neutral-800 flex-shrink-0">
        <img
          src={user.profileImage || "https://via.placeholder.com/150"}
          alt={user.username}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="flex flex-col flex-1 min-w-0">
        <span className="text-sm font-bold">{user.username}</span>
        <span className="text-xs text-neutral-400 truncate">{user.bio || ""}</span>
      </div>
      {distance !== null && (
        <div className="flex items-center gap-1 text-neutral-500 shrink-0">
          <MapPin size={11} />
          <span className="text-[11px]">{distance.toFixed(1)} km</span>
        </div>
      )}
    </div>
  )
}

const SearchDrawer = ({ isOpen, onClose }) => {
  const [searchQuery, setSearchQuery] = useState('')
  const { handleSearchUser } = useSearch()
  const { users, loading } = useSelector((state) => state.search)
  const { currentUserLocation } = useSelector((state) => state.location)
  const debounceTimer = useRef(null)
  const navigate = useNavigate()

  // Debounced search — 400ms delay
  useEffect(() => {
    // Clear previous timer
    if (debounceTimer.current) {
      clearTimeout(debounceTimer.current)
    }

    // If query is empty, don't search
    if (!searchQuery.trim()) return

    // Set new timer
    debounceTimer.current = setTimeout(() => {
      handleSearchUser(searchQuery.trim())
    }, 400)

    // Cleanup on unmount or query change
    return () => {
      if (debounceTimer.current) {
        clearTimeout(debounceTimer.current)
      }
    }
  }, [searchQuery])

  const handleUserClick = (username) => {
    navigate(`/profile/${username}`)
    onClose()
  }

  if (!isOpen) return null

  return (
    <div className="fixed top-0 md:left-[72px] left-0 h-screen bg-black border-r border-neutral-800 z-[70] flex flex-col shadow-2xl md:w-[380px] w-full text-white transition-all duration-300">
      <div className="p-6 pb-4">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold">Search</h2>
          <button
            onClick={onClose}
            className="p-1 hover:bg-neutral-800 rounded-full transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        {/* Search Input */}
        <div className="relative mb-6">
          <input
            type="text"
            placeholder="Search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-neutral-900 border-none rounded-lg px-4 py-2.5 pl-10 text-sm focus:ring-1 focus:ring-neutral-700 outline-none placeholder:text-neutral-500"
          />
          <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500" size={16} />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 bg-neutral-700 rounded-full p-0.5"
            >
              <X size={10} className="text-neutral-400" />
            </button>
          )}
        </div>
      </div>

      {/* Search Results */}
      <div className="border-t border-neutral-900 pt-4 px-3 flex-1 flex flex-col overflow-hidden">
        <div className="flex-1 overflow-y-auto custom-scrollbar pr-1">
          {loading ? (
            <div className="flex justify-center items-center py-8">
              <Loader2 size={24} className="animate-spin text-neutral-500" />
            </div>
          ) : searchQuery.trim() && users.length === 0 ? (
            <p className="text-center text-neutral-500 text-sm py-8">No results found</p>
          ) : (
            users.map((user) => (
              <SearchResultItem
                key={user._id}
                user={user}
                onClick={handleUserClick}
                currentUserLocation={currentUserLocation}
              />
            ))
          )}
        </div>
      </div>
    </div>
  )
}

export default SearchDrawer


