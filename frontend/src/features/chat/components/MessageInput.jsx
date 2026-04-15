import React, { useState, useEffect } from 'react';
import { Smile, Image, Send } from 'lucide-react';

const MessageInput = ({ onSendMessage, onTyping }) => {
    const [message, setMessage] = useState('');

    const handleSend = () => {
        if (message.trim()) {
            onSendMessage(message);
            setMessage('');
        }
    };

    const handleChange = (e) => {
        setMessage(e.target.value);
        onTyping(); // Trigger typing event
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter') {
            handleSend();
        }
    };

    return (
        <div className="p-4 pb-20 md:pb-4 bg-black border-t border-neutral-800">
            <div className="flex items-center gap-3 bg-neutral-900 rounded-full px-4 py-2">
                <button className="text-white hover:text-neutral-400">
                    <Smile size={24} />
                </button>
                <input
                    type="text"
                    placeholder="Message..."
                    className="flex-1 bg-transparent border-none outline-none text-white text-sm"
                    value={message}
                    onChange={handleChange}
                    onKeyDown={handleKeyDown}
                />
                <button className="text-white hover:text-neutral-400">
                    <Image size={24} />
                </button>
                {message.trim() && (
                    <button 
                        onClick={handleSend}
                        className="text-blue-500 font-bold text-sm hover:text-white transition-colors"
                    >
                        Send
                    </button>
                )}
            </div>
        </div>
    );
};

export default MessageInput;
