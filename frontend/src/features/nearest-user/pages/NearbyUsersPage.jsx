import React, { useMemo } from 'react'
import { useSelector } from 'react-redux'
import { Link } from 'react-router'
import { getDistance } from '../../utils/getDistance'
import { MapPin, Loader2 } from 'lucide-react'

const PROFILE_IMAGE_PLACEHOLDER = "https://ik.imagekit.io/yhpyhjdvf/auth/vector-flat-illustration-grayscale-avatar-user-profile-person-icon-gender-neutral-silhouette-profile-picture-suitable-social-media-profiles-icons-screensavers-as-templatex9xa_719432-2210.avif"

const NearbyUsersPage = () => {
  const { nearbySuggested, currentUserLocation, loading } = useSelector((state) => state.location)

  // Memoized sorted users with distance calculation
  const sortedUsers = useMemo(() => {
    if (!nearbySuggested) return [];
    if (!currentUserLocation) return nearbySuggested;

    return [...nearbySuggested]
      .map(user => {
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
  }, [nearbySuggested, currentUserLocation]);

  return (
    <div className="flex flex-col h-full bg-black text-white overflow-y-auto no-scrollbar pt-10">
      <div className="px-6 max-w-2xl mx-auto w-full">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 gap-4">
            <Loader2 className="animate-spin text-neutral-700" size={32} />
            <p className="text-sm text-neutral-500 italic font-medium">Scanning area...</p>
          </div>
        ) : sortedUsers.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center gap-4">
             <div className="w-20 h-20 rounded-full bg-neutral-900 flex items-center justify-center">
                <MapPin size={40} className="text-neutral-700 opacity-20" />
             </div>
             <p className="text-neutral-400 font-medium tracking-tight">No nearby explorers found yet.</p>
             <p className="text-[11px] text-neutral-600 max-w-[240px] leading-relaxed">Try moving to a different location or check back soon.</p>
          </div>
        ) : (
          <div className="grid grid-cols-3 gap-y-10 gap-x-4 pb-20 justify-items-center">
            {sortedUsers.map((user) => (
              <Link 
                to={`/profile/${user.username}`}
                key={user._id}
                className="flex flex-col items-center gap-2.5 group"
              >
                {/* Outer Circle Ring */}
                <div className="relative">
                  <div className="w-20 h-20 rounded-full bg-neutral-900 border-2 border-neutral-800 p-0.5 group-hover:border-neutral-600 transition-all duration-300">
                    <img
                      src={user.profileImage || PROFILE_IMAGE_PLACEHOLDER}
                      alt={user.username}
                      className="w-full h-full object-cover rounded-full"
                    />
                  </div>
                  
                  {/* Online Status Dot */}
                  <span
                    className={`absolute bottom-0 right-1 w-4 h-4 rounded-full border-2 border-black ${
                      user.isOnline
                        ? 'bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.4)]'
                        : 'bg-neutral-600'
                    }`}
                  />
                </div>

                {/* User Info Below Circle */}
                <div className="text-center overflow-hidden w-full px-1">
                  <p className="text-[11px] font-bold text-white truncate truncate w-full group-hover:text-neutral-300 transition-colors">
                    {user.username}
                  </p>
                  <p className="text-[10px] text-blue-400/80 font-semibold mt-0.5">
                    {user.distance !== undefined ? `${user.distance.toFixed(2)} km` : ''}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default NearbyUsersPage
