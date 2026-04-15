import React, { useEffect, useState, useRef } from 'react';
import { Search, Edit } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation } from 'react-router';
import { getInbox, getMessages, sendMessage, markAsSeen } from '../services/chat.api';
import { getSocket } from '../../shared/services/socket.service';
import ChatWindow from '../components/ChatWindow';
import NewChatModal from '../components/NewChatModal';
import { useChat } from '../hooks/useChat';
import { useChatSocket } from '../hooks/useChatSocket';

const Chat = () => {
    const dispatch = useDispatch();
    const { user } = useSelector((state) => state.auth);
    const { inbox, messages, loading, error, typingUser, activeConversation } = useSelector((state) => state.chat);
    const { handleGetInbox, fetchMessages, handleSendMessage, handleMarkAsSeen, handleSetActiveConversation } = useChat();
    const [searchQuery, setSearchQuery] = useState('');
    const [isNewChatModalOpen, setIsNewChatModalOpen] = useState(false);
    const location = useLocation();
    const socket = getSocket();

    // Use our new socket hook
    useChatSocket(activeConversation, user);

    // Fetch Inbox on mount
    useEffect(() => {
        handleGetInbox();
    }, []);

    // Handle starting a chat from profile
    useEffect(() => {
        if (location.state?.selectedUser) {
            handleStartNewChat(location.state.selectedUser);
        }
    }, [location.state, inbox]);

    const handleSelectConversation = (convo) => {
        // Agar same conversation already active hai to kuch mat karo
        if (activeConversation?._id && activeConversation._id === convo._id) return;

        if (activeConversation?._id) {
            socket.emit('leaveChat', activeConversation._id);
        }
        handleSetActiveConversation(convo);
        if (convo._id) {
            socket.emit('joinChat', convo._id);
            handleMarkAsSeen(convo._id);
        }
    };

    const onSendMessage = async (content) => {
        if (!activeConversation) return;
        const receiver = activeConversation.participants.find(p => p._id !== user._id);

        const data = await handleSendMessage(receiver._id, content);
        if (data?.success) {
            if (!activeConversation._id) {
                const updatedConvo = {
                    ...activeConversation,
                    _id: data.message.conversationId,
                    temp: false
                };
                handleSetActiveConversation(updatedConvo);
                socket.emit('joinChat', data.message.conversationId);
            }
            handleGetInbox();
        }
    };

    const handleTyping = () => {
        if (!activeConversation || !activeConversation._id) return;
        socket.emit('typing', { conversationId: activeConversation._id, userId: user._id });

        clearTimeout(window.typingTimeout);
        window.typingTimeout = setTimeout(() => {
            socket.emit('stopTyping', { conversationId: activeConversation._id, userId: user._id });
        }, 2000);
    };

    const handleStartNewChat = (selectedUser) => {
        setIsNewChatModalOpen(false);

        const existing = inbox.find(c =>
            c.participants.some(p => p._id === selectedUser._id)
        );

        if (existing) {
            handleSelectConversation(existing);
        } else {
            const tempConvo = {
                _id: null,
                participants: [user, selectedUser],
                temp: true
            };
            handleSetActiveConversation(tempConvo);
        }
    };

    return (
        <div className="flex h-full text-white overflow-hidden">
            {/* Left Panel - Chat List */}
            <div className={`w-full md:w-[350px] border-r border-neutral-800 flex flex-col h-full shrink-0 ${activeConversation ? 'hidden md:flex' : 'flex'}`}>
                <div className="p-5 pb-3 flex items-center justify-between">
                    <h2 className="text-xl font-bold">{user?.username}</h2>
                    <button
                        onClick={() => setIsNewChatModalOpen(true)}
                        className="hover:bg-neutral-800 p-2 rounded-full transition-colors"
                    >
                        <Edit size={20} />
                    </button>
                </div>

                {/* Search Bar */}
                <div className="px-4 pb-3">
                    <div className="relative">
                        <input
                            type="text"
                            placeholder="Search"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full bg-neutral-900 border-none rounded-lg px-4 py-2 pl-10 text-sm outline-none placeholder:text-neutral-500"
                        />
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500" size={16} />
                    </div>
                </div>

                {/* Messages List */}
                <div className="flex-1 overflow-y-auto custom-scrollbar">
                    <p className="px-5 py-2 text-sm font-bold">Messages</p>
                    {inbox.length === 0 ? (
                        <div className="px-5 py-10 text-center text-neutral-500 text-sm">
                            No messages yet.
                        </div>
                    ) : (
                        inbox.map((convo) => {
                            const otherUser = convo.participants.find(p => p._id !== user._id);
                            return (
                                <div
                                    key={convo._id}
                                    onClick={() => handleSelectConversation(convo)}
                                    className={`flex items-center gap-3 px-5 py-3 hover:bg-neutral-900 cursor-pointer transition-colors ${activeConversation?._id === convo._id ? 'bg-neutral-900' : ''
                                        }`}
                                >
                                    <div className="w-12 h-12 rounded-full overflow-hidden bg-neutral-800 shrink-0">
                                        <img
                                            src={otherUser?.profileImage || "https://ik.imagekit.io/yhpyhjdvf/auth/vector-flat-illustration-grayscale-avatar-user-profile-person-icon-gender-neutral-silhouette-profile-picture-suitable-social-media-profiles-icons-screensavers-as-templatex9xa_719432-2210.avif"}
                                            alt={otherUser?.username}
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className="text-sm font-medium text-white truncate">
                                            {otherUser?.username}
                                        </p>
                                        <p className="text-xs text-neutral-500 truncate">
                                            {convo.lastMessage?.content}
                                        </p>
                                    </div>
                                </div>
                            );
                        })
                    )}
                </div>
            </div>

            {/* Right Panel - Chat Window or Empty State */}
            <div className={`flex-1 flex flex-col h-full bg-black ${!activeConversation ? 'hidden md:flex' : 'flex'}`}>
                {activeConversation ? (
                    <ChatWindow
                        onSendMessage={onSendMessage}
                        onTyping={handleTyping}
                        typingUser={typingUser}
                        currentUserId={user._id}
                    />
                ) : (
                    <div className="flex-1 flex flex-col items-center justify-center gap-3">
                        <div className="w-24 h-24 rounded-full border-2 border-white flex items-center justify-center">
                            <MessageCircleIcon size={44} />
                        </div>
                        <h3 className="text-xl font-semibold">Your messages</h3>
                        <p className="text-sm text-neutral-500">Send a message to start a chat.</p>
                        <button
                            onClick={() => setIsNewChatModalOpen(true)}
                            className="mt-2 bg-blue-500 hover:bg-blue-600 text-white text-sm font-semibold px-5 py-2 rounded-lg transition-colors"
                        >
                            Send message
                        </button>
                    </div>
                )}
            </div>

            {isNewChatModalOpen && (
                <NewChatModal
                    onClose={() => setIsNewChatModalOpen(false)}
                    onSelectUser={handleStartNewChat}
                />
            )}
        </div>
    );
};

const MessageCircleIcon = ({ size }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
    </svg>
);

export default Chat;
