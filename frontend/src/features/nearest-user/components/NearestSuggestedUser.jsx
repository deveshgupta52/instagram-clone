import React from 'react'

const PROFILE_IMAGE_PLACEHOLDER = "https://ik.imagekit.io/yhpyhjdvf/auth/vector-flat-illustration-grayscale-avatar-user-profile-person-icon-gender-neutral-silhouette-profile-picture-suitable-social-media-profiles-icons-screensavers-as-templatex9xa_719432-2210.avif"

const NearestSuggestedUser = () => {
  // Dummy data for suggested nearby users
  const suggestedUsers = [
    { id: 1, username: 'ishit_tyagi', profileImage: '', isOnline: true },
    { id: 2, username: 'anshiiiiiii', profileImage: '', isOnline: false },
    { id: 3, username: 'sakshi_m', profileImage: '', isOnline: true },
    { id: 4, username: 'vishwas', profileImage: '', isOnline: false },
    { id: 5, username: 'radhika_t', profileImage: '', isOnline: true },
    { id: 6, username: 'faraz.dev', profileImage: '', isOnline: true },
    { id: 7, username: 'mannan_8', profileImage: '', isOnline: false },
    { id: 8, username: 'rehanpash', profileImage: '', isOnline: true },
    { id: 9, username: 'epa._.03', profileImage: '', isOnline: false },
  ]

  return (
    <div className="w-full">
      <h3 className="text-sm font-bold text-neutral-400 uppercase tracking-wider mb-5 px-1">
        Suggested for you
      </h3>

      <div className="grid grid-cols-3 gap-4">
        {suggestedUsers.map((user) => (
          <div
            key={user.id}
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

              {/* Online/Offline Dot */}
              <span
                className={`absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full border-2 border-black ${
                  user.isOnline
                    ? 'bg-green-500 shadow-[0_0_6px_2px_rgba(34,197,94,0.5)]'
                    : 'bg-neutral-600'
                }`}
              />
            </div>

            {/* Username */}
            <p className="text-[11px] font-semibold text-white truncate max-w-[75px] group-hover:text-neutral-300 transition-colors">
              {user.username}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default NearestSuggestedUser
