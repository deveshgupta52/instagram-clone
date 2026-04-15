import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { getSocket } from '../../shared/services/socket.service';
import { addMessage, updateInboxMessage, setTypingUser, setMessagesSeen } from '../chat.slice';
import { markAsSeen } from '../services/chat.api';

export const useChatSocket = (activeConversation, currentUser) => {
    const dispatch = useDispatch();
    const socket = getSocket();

    useEffect(() => {
        if (!socket) return;

        const handleNewMessage = (message) => {
            // Update messages list if it belongs to active conversation
            if (activeConversation && message.conversationId === activeConversation._id) {
                dispatch(addMessage(message));
                
                // If message is from someone else, mark as seen
                if (message.senderId !== currentUser?._id) {
                    markAsSeen(activeConversation._id);
                }
            }
            
            // Always update inbox preview
            dispatch(updateInboxMessage(message));
        };

        const handleUserTyping = ({ conversationId, userId }) => {
            if (activeConversation?._id === conversationId && userId !== currentUser?._id) {
                dispatch(setTypingUser(userId));
            }
        };

        const handleUserStopTyping = ({ conversationId, userId }) => {
            if (activeConversation?._id === conversationId) {
                dispatch(setTypingUser(null));
            }
        };

        const handleMessagesSeen = ({ conversationId, userId }) => {
            if (activeConversation?._id === conversationId && userId !== currentUser?._id) {
                dispatch(setMessagesSeen({ conversationId, userId }));
            }
        };

        socket.on('newMessage', handleNewMessage);
        socket.on('userTyping', handleUserTyping);
        socket.on('userStopTyping', handleUserStopTyping);
        socket.on('messagesSeen', handleMessagesSeen);

        return () => {
            socket.off('newMessage', handleNewMessage);
            socket.off('userTyping', handleUserTyping);
            socket.off('userStopTyping', handleUserStopTyping);
            socket.off('messagesSeen', handleMessagesSeen);
        };
    }, [socket, activeConversation, currentUser?._id, dispatch]);
};
