import React from 'react'
import { PlusSquare, Heart } from 'lucide-react'
import { Link } from 'react-router'

const Topbar = ({ onNotifClick }) => {
  return (
    <header className="md:hidden sticky top-0 z-[60] flex items-center justify-between px-4 py-3 bg-neutral-950 border-b border-neutral-800">
      {/* Left: Create Post */}
      <Link to="/create-post" className="text-white hover:text-neutral-300 transition">
        <PlusSquare className="w-6 h-6" />
      </Link>

      {/* Center: Animated Nearby Pill */}
      <Link to="/nearby-users" className="flex items-center">
        <div className="flex items-center gap-2.5 bg-neutral-900 border border-neutral-800 px-4 py-1.5 rounded-full hover:bg-neutral-800 transition-colors">
          <span className="text-xs font-bold tracking-tight text-white uppercase opacity-90">nearby users</span>
          {/* Eyes Container */}
          <div className="flex gap-1">
            {/* Eye 1 */}
            <div className="w-4 h-4 rounded-full bg-white flex items-center justify-center p-[2px]">
              <div className="w-full h-full rounded-full bg-white relative">
                 <div className="w-2 h-2 rounded-full bg-black absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-look"></div>
              </div>
            </div>
            {/* Eye 2 */}
            <div className="w-4 h-4 rounded-full bg-white flex items-center justify-center p-[2px]">
              <div className="w-full h-full rounded-full bg-white relative">
                 <div className="w-2 h-2 rounded-full bg-black absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-look"></div>
              </div>
            </div>
          </div>
        </div>
      </Link>

      {/* Right: Notifications */}
      <button 
        onClick={onNotifClick}
        className="text-white hover:text-neutral-300 transition"
      >
        <Heart className="w-6 h-6" />
      </button>
    </header>
  )
}

export default Topbar
