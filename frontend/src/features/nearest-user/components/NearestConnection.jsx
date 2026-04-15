import React, { useRef, useMemo } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router'
import { getDistance } from '../../utils/getDistance'

const PROFILE_IMAGE_PLACEHOLDER = "https://ik.imagekit.io/yhpyhjdvf/auth/vector-flat-illustration-grayscale-avatar-user-profile-person-icon-gender-neutral-silhouette-profile-picture-suitable-social-media-profiles-icons-screensavers-as-templatex9xa_719432-2210.avif"

const NearestConnection = () => {
  const scrollRef = useRef(null)
  const navigate = useNavigate()

  // Dummy data for nearby users
  const {nearbyConnections, currentUserLocation}=useSelector((state)=>state.location)

  // Memoized sorted users with distance calculation
  const sortedNearbyUsers = useMemo(() => {
    if (!nearbyConnections) return [];
    if (!currentUserLocation) return nearbyConnections;

    return nearbyConnections
      .map(user => {
        // Mongo coordinates are [lng, lat]
        const [userLng, userLat] = user.location?.coordinates || [0, 0];
        const distance = getDistance(
          currentUserLocation.latitude,
          currentUserLocation.longitude,
          userLat,
          userLng
        );
        return { ...user, distance };
      })
      .sort((a, b) => a.distance - b.distance);
  }, [nearbyConnections, currentUserLocation]);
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
        className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-neutral-950
        
        backdrop-blur-md border border-neutral-800 p-1.5 rounded-full text-white opacity-0 group-hover:opacity-100 transition-opacity hover:bg-neutral-800 -ml-4"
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
        
        {sortedNearbyUsers?.map((user) => (
          <div key={user._id} onClick={() => navigate(`/profile/${user.username}`)} className="flex flex-col items-center  min-w-[80px] cursor-pointer group/item">
            {/* Profile Image - No Gradient Border */}
            <div className="relative w-14 h-14 rounded-full p-[2px]">
              <div className="w-full h-full rounded-full overflow-hidden">
                <img 
                  src={user.profileImage || PROFILE_IMAGE_PLACEHOLDER} 
                  alt={user.username} 
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Online/Offline Dot */}
              <span
                className={`absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full border-2 border-black ${
                  user.isOnline
                    ? 'bg-green-500 shadow-[0_0_6px_2px_rgba(34,197,94,0.5)]'
                    : 'bg-neutral-600'
                }`}
              />
            </div>

            {/* User Info */}
            <div className="text-center">
              <p className="text-[11px] font-semibold text-white truncate max-w-[75px]">
                {user.username}
              </p>
              <p className="text-[9px] text-neutral-500 truncate max-w-[75px]">
                {user.distance !== undefined ? `${user.distance.toFixed(2)} km` : ''}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default NearestConnection
