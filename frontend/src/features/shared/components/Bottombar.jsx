import React from 'react'
import { Home, Compass, Send, Search } from 'lucide-react'
import { Link, useLocation } from 'react-router'
import { useSelector } from 'react-redux'

const PROFILE_IMAGE_PLACEHOLDER = "https://ik.imagekit.io/yhpyhjdvf/auth/vector-flat-illustration-grayscale-avatar-user-profile-person-icon-gender-neutral-silhouette-profile-picture-suitable-social-media-profiles-icons-screensavers-as-templatex9xa_719432-2210.avif"

const Bottombar = ({ onSearchClick }) => {
  const location = useLocation()
  const loggedInUser = useSelector((state) => state.auth.user)
  
  const navItems = [
    { icon: Home, label: 'Home', href: '/' },
    { icon: Compass, label: 'Explore', href: '/explore' },
    { icon: Send, label: 'Messages', href: '/messages' },
    { icon: Search, label: 'Search', onClick: onSearchClick },
  ]

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-neutral-950 border-t border-neutral-800 z-[60] px-6 py-3">
      <div className="flex items-center justify-between max-w-md mx-auto">
        {navItems.map((item) => (
          item.onClick ? (
            <button
              key={item.label}
              onClick={item.onClick}
              className="p-2 text-white hover:bg-neutral-900 rounded-lg transition-colors"
            >
              <item.icon className={`w-6 h-6 ${location.pathname === item.href ? 'fill-white' : ''}`} />
            </button>
          ) : (
            <Link
              key={item.label}
              to={item.href}
              className="p-2 text-white hover:bg-neutral-900 rounded-lg transition-colors"
            >
              <item.icon className={`w-6 h-6 ${location.pathname === item.href ? 'fill-white' : ''}`} />
            </Link>
          )
        ))}

        {/* Profile Circle */}
        <Link 
          to={`/profile/${loggedInUser?.username}`}
          className={`p-1 rounded-full border-2 transition-all ${
            location.pathname.startsWith('/profile') 
              ? 'border-white' 
              : 'border-transparent'
          }`}
        >
          <div className="w-7 h-7 rounded-full overflow-hidden bg-neutral-800">
            <img 
              src={loggedInUser?.profileImage || PROFILE_IMAGE_PLACEHOLDER} 
              alt="Profile" 
              className="w-full h-full object-cover"
            />
          </div>
        </Link>
      </div>
    </nav>
  )
}

export default Bottombar
