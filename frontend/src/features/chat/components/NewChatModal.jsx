import React, { useState, useEffect } from 'react';
import { X, Search } from 'lucide-react';
import { searchUser } from '../../search/services/search.api';

const NewChatModal = ({ onClose, onSelectUser }) => {
    const [query, setQuery] = useState('');
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const delayDebounceFn = setTimeout(async () => {
            if (query.trim()) {
                setLoading(true);
                try {
                    const data = await searchUser(query, 1);
                    if (data.users) {
                        setUsers(data.users);
                    }
                } catch (error) {
                    console.error("Error searching users:", error);
                } finally {
                    setLoading(false);
                }
            } else {
                setUsers([]);
            }
        }, 500);

        return () => clearTimeout(delayDebounceFn);
    }, [query]);

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
            <div className="bg-neutral-900 w-full max-w-md rounded-xl overflow-hidden border border-neutral-800 shadow-2xl flex flex-col max-h-[80vh]">
                {/* Header */}
                <div className="flex items-center justify-between px-4 py-3 border-b border-neutral-800">
                    <button onClick={onClose} className="text-white hover:text-neutral-400">
                        <X size={24} />
                    </button>
                    <h2 className="text-base font-bold text-white">New Message</h2>
                    <button 
                        className={`text-sm font-bold ${users.length > 0 ? 'text-blue-500' : 'text-blue-500/50 cursor-not-allowed'}`}
                        disabled={true} // For multiple selection, but we do 1-on-1 for now
                    >
                        Next
                    </button>
                </div>

                {/* Search Input */}
                <div className="flex items-center px-4 py-2 border-b border-neutral-800">
                    <span className="text-sm font-semibold text-white mr-4">To:</span>
                    <div className="flex-1 relative">
                        <input
                            type="text"
                            placeholder="Search..."
                            className="w-full bg-transparent border-none outline-none text-white text-sm py-1"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            autoFocus
                        />
                    </div>
                </div>

                {/* User List */}
                <div className="flex-1 overflow-y-auto custom-scrollbar">
                    {loading ? (
                        <div className="flex justify-center p-10">
                            <div className="w-6 h-6 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                        </div>
                    ) : users.length > 0 ? (
                        users.map((user) => (
                            <div
                                key={user._id}
                                onClick={() => onSelectUser(user)}
                                className="flex items-center gap-3 px-4 py-2 hover:bg-neutral-800 cursor-pointer transition-colors"
                            >
                                <div className="w-11 h-11 rounded-full overflow-hidden bg-neutral-800 shrink-0">
                                    <img
                                        src={user.profileImage || "https://ik.imagekit.io/yhpyhjdvf/auth/vector-flat-illustration-grayscale-avatar-user-profile-person-icon-gender-neutral-silhouette-profile-picture-suitable-social-media-profiles-icons-screensavers-as-templatex9xa_719432-2210.avif"}
                                        alt={user.username}
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                <div className="flex-1">
                                    <p className="text-sm font-semibold text-white">{user.username}</p>
                                    <p className="text-xs text-neutral-500">{user.username}</p>
                                </div>
                            </div>
                        ))
                    ) : query.trim() ? (
                        <div className="p-10 text-center text-neutral-500 text-sm">
                            No account found.
                        </div>
                    ) : (
                        <div className="p-4 text-xs font-semibold text-neutral-400">
                            RECENT
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default NewChatModal;
