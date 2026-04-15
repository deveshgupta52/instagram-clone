import React from 'react';
import { format } from 'date-fns';

const MessageBubble = ({ message, isSender }) => {

    console.log(isSender)
    return (
        <div className={`flex flex-col ${isSender ? 'items-end' : 'items-start'} mb-2 px-4`}>
            <div
                className={`max-w-[70%] px-4 py-2 rounded-2xl text-sm ${
                    isSender
                        ? 'bg-blue-600 text-white rounded-tr-none'
                        : 'bg-neutral-800 text-white rounded-tl-none'
                }`}
            >
                {message.messageType === 'text' ? (
                    <p>{message.content}</p>
                ) : (
                    <img src={message.content} alt="shared" className="rounded-lg max-w-full" />
                )}
            </div>
            <div className="flex items-center gap-1 mt-1">
                <span className="text-[10px] text-neutral-500">
                    {format(new Date(message.createdAt), 'HH:mm')}
                </span>
                {isSender && (
                    <span className="text-[10px] text-neutral-400 capitalize">
                        {message.status === 'seen' ? 'Seen' : message.status}
                    </span>
                )}
            </div>
        </div>
    );
};

export default MessageBubble;
