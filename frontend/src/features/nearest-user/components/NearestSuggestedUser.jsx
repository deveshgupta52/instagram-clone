import React, { useMemo } from 'react'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router'
import { getDistance } from '../../utils/getDistance'

const PROFILE_IMAGE_PLACEHOLDER = "https://ik.imagekit.io/yhpyhjdvf/auth/vector-flat-illustration-grayscale-avatar-user-profile-person-icon-gender-neutral-silhouette-profile-picture-suitable-social-media-profiles-icons-screensavers-as-templatex9xa_719432-2210.avif"

const NearestSuggestedUser = () => {
  const navigate = useNavigate()
  const { nearbySuggested, currentUserLocation } = useSelector((state) => state.location)

  // Memoized sorted suggested users with distance calculation
  const sortedSuggestedUsers = useMemo(() => {
    if (!nearbySuggested) return [];
    if (!currentUserLocation) return nearbySuggested;

    return nearbySuggested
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
    <div className="w-full">
      <h3 className="text-sm font-bold text-neutral-400 uppercase tracking-wider mb-5 px-1">
        Nearest Suggested
      </h3>


      <div className="grid grid-cols-3 gap-4">
        {sortedSuggestedUsers.map((user) => (
          <div
            key={user._id}
            onClick={() => navigate(`/profile/${user.username}`)}
            className="flex flex-col items-center gap-2 cursor-pointer group"
          >
            {/* Profile Image with Online Status */}
            <div className="relative">
              <div className="w-16 h-16 rounded-full overflow-hidden bg-neutral-800 group-hover:ring-2 group-hover:ring-neutral-600 transition-all">
                <img
                  src={user.profileImage || PROFILE_IMAGE_PLACEHOLDER}
                  alt={user.username}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Online/Offline Dot (Assuming online status exists or defaulting to offline) */}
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
              <p className="text-[11px] font-semibold text-white truncate max-w-[75px] group-hover:text-neutral-300 transition-colors">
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

export default NearestSuggestedUser
