import React, { useEffect, useRef } from 'react';
import { Phone, Video, Info } from 'lucide-react';
import MessageBubble from './MessageBubble';
import MessageInput from './MessageInput';
import { useSelector } from 'react-redux';
import { useChat } from '../hooks/useChat';


const ChatWindow = ({ onSendMessage, onTyping, typingUser, currentUserId }) => {
    const scrollRef = useRef(null);
     console.log(currentUserId)
    const {messages = [], activeConversation} = useSelector((state) => state.chat);
    const {fetchMessages} = useChat();
    const {user: currentUser} = useSelector((state) => state.auth);

    
    const scrollToBottom = () => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    };

    useEffect(() => {
        if (activeConversation?._id) {
            fetchMessages(activeConversation._id);
        }
    }, [activeConversation?._id]);

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    if (!activeConversation) return null;

    const otherUser = activeConversation.participants?.find(p => p._id !== currentUser?._id);

    return (
        <div className="flex-1 flex flex-col h-full w-full">
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-3 border-b border-neutral-800">
                <div 
                    className="flex items-center gap-3 cursor-pointer group"
                    onClick={() => window.location.href = `/profile/${otherUser?.username}`}
                >
                    <div className="w-8 h-8 rounded-full overflow-hidden bg-neutral-800">
                        <img 
                            src={otherUser?.profileImage || "https://ik.imagekit.io/yhpyhjdvf/auth/vector-flat-illustration-grayscale-avatar-user-profile-person-icon-gender-neutral-silhouette-profile-picture-suitable-social-media-profiles-icons-screensavers-as-templatex9xa_719432-2210.avif"} 
                            alt={otherUser?.username} 
                            className="w-full h-full object-cover"
                        />
                    </div>
                    <div>
                        <p className="text-sm font-bold text-white group-hover:text-neutral-400">
                            {otherUser?.username}
                        </p>
                        {otherUser?.isOnline && (
                            <p className="text-[10px] text-green-500 font-medium">Active now</p>
                        )}
                    </div>
                </div>
                <div className="flex gap-4">
                    <button className="hover:text-neutral-400"><Phone size={20} /></button>
                    <button className="hover:text-neutral-400"><Video size={20} /></button>
                    <button className="hover:text-neutral-400"><Info size={20} /></button>
                </div>
            </div>

            {/* Messages Area */}
            <div 
                ref={scrollRef}
                className="flex-1 overflow-y-auto custom-scrollbar py-4"
                style={{ scrollbarWidth: 'thin', scrollbarColor: '#111111 transparent' }}
            >
                {messages.map((msg, index) => (
                    <MessageBubble 
                        key={msg._id || index} 
                        message={msg} 
                        isSender={msg.senderId === currentUserId} 
                    />
                ))}
                
                {typingUser && typingUser === otherUser?._id && (
                    <div className="px-6 py-1">
                        <p className="text-[10px] text-neutral-500">Typing...</p>
                    </div>
                )}
            </div>

            {/* Input */}
            <MessageInput 
                onSendMessage={onSendMessage} 
                onTyping={onTyping} 
            />
        </div>
    );
};

export default ChatWindow;
