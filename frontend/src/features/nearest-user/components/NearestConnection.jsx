import React, { useRef } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

const PROFILE_IMAGE_PLACEHOLDER = "https://ik.imagekit.io/yhpyhjdvf/auth/vector-flat-illustration-grayscale-avatar-user-profile-person-icon-gender-neutral-silhouette-profile-picture-suitable-social-media-profiles-icons-screensavers-as-templatex9xa_719432-2210.avif"

const NearestConnection = () => {
  const scrollRef = useRef(null)

  // Dummy data for nearby users
  const nearbyUsers = [
    { id: 1, username: 'lll.xo', location: '500m', profileImage: '' },
    { id: 2, username: 'artistdevesh', location: '600m', profileImage: '' },
    { id: 3, username: 'aaaa', location: '700m', profileImage: '' },
    { id: 4, username: 'epa._.03', location: '800m', profileImage: '' },
    { id: 5, username: 'faraz', location: '900m', profileImage: '' },
    { id: 6, username: 'shayari', location: '1km', profileImage: '' },
    { id: 7, username: 'mannan_8', location: '1.2km', profileImage: '' },
    { id: 8, username: 'rehanpash...', location: '1.5km', profileImage: '' },
    { id: 9, username: 'raghavcha...', location: '2km', profileImage: '' },
  ]

  const scroll = (direction) => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current
      const scrollTo = direction === 'left' 
        ? scrollLeft - clientWidth / 2 
        : scrollLeft + clientWidth / 2
      
      scrollRef.current.scrollTo({
        left: scrollTo,
        behavior: 'smooth'
      })
    }
  }

  return (
    <div className="relative group w-full max-w-4xl mx-auto py-6">
      

      {/* Navigation Buttons */}
      <button 
        onClick={() => scroll('left')}
        className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-black/60 backdrop-blur-md border border-neutral-800 p-1.5 rounded-full text-white opacity-0 group-hover:opacity-100 transition-opacity hover:bg-neutral-800 -ml-4"
      >
        <ChevronLeft size={20} />
      </button>

      <button 
        onClick={() => scroll('right')}
        className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-black/60 backdrop-blur-md border border-neutral-800 p-1.5 rounded-full text-white opacity-0 group-hover:opacity-100 transition-opacity hover:bg-neutral-800 -mr-4"
      >
        <ChevronRight size={20} />
      </button>

      {/* Scrollable Container */}
      <div 
        ref={scrollRef}
        className="flex gap-6 overflow-x-auto scroll-smooth no-scrollbar px-2"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        <style dangerouslySetInnerHTML={{ __html: `.no-scrollbar::-webkit-scrollbar { display: none; }` }} />
        
        {nearbyUsers.map((user) => (
          <div key={user.id} className="flex flex-col items-center gap-2 min-w-[80px] cursor-pointer group/item">
            {/* Profile Image - No Gradient Border */}
            <div className="relative w-16 h-16 rounded-full p-[2px] bg-neutral-800 group-hover/item:bg-neutral-700 transition-colors">
              <div className="w-full h-full rounded-full overflow-hidden border-2 border-black">
                <img 
                  src={user.profileImage || PROFILE_IMAGE_PLACEHOLDER} 
                  alt={user.username} 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* User Info */}
            <div className="text-center">
              <p className="text-[11px] font-semibold text-white truncate max-w-[75px]">
                {user.username}
              </p>
              <p className="text-[9px] text-neutral-500 truncate max-w-[75px]">
                {user.location}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default NearestConnection
