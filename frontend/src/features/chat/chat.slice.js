import { createSlice } from "@reduxjs/toolkit";

const chatSlice = createSlice({
    name: "chat",
    initialState: {
        inbox: [],
        messages: [],
        activeUser: null,
        activeConversation: null,
        typingUser: null,
        loading: false,
        error: null
    },
    reducers: {
        setInbox: (state, action) => {
            state.inbox = action.payload;
        },
        addMessage: (state, action) => {
            const exists = state.messages.find(m => m._id === action.payload._id);
            if (!exists) {
                state.messages = [...state.messages, action.payload];
            }
        },
        setMessages: (state, action) => {
            state.messages = action.payload;
        },
        setActiveUser: (state, action) => {
            state.activeUser = action.payload;
        },
        setTypingUser: (state, action) => {
            state.typingUser = action.payload;
        },
        setLoading: (state, action) => {
            state.loading = action.payload;
        },
        setError: (state, action) => {
            state.error = action.payload;
        },
        setActiveConversation: (state, action) => {
            state.activeConversation = action.payload;
            state.typingUser = null; 
            state.messages = []; // Clear old messages on conversation switch
        },
        updateInboxMessage: (state, action) => {
            const message = action.payload;
            const convoIndex = state.inbox.findIndex(c => c._id === message.conversationId);
            if (convoIndex !== -1) {
                state.inbox[convoIndex].lastMessage = message;
                state.inbox[convoIndex].updatedAt = new Date().toISOString();
                // Sort inbox by updatedAt
                state.inbox.sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));
            }
        },
        setMessagesSeen: (state, action) => {
            const { conversationId, userId } = action.payload;
            state.messages = state.messages.map(m => 
                m.conversationId === conversationId ? { ...m, status: 'seen' } : m
            );
        }
    }
})

export const { 
    setInbox, 
    setMessages, 
    addMessage,
    setActiveUser, 
    setTypingUser, 
    setLoading, 
    setError,
    updateInboxMessage,
    setMessagesSeen,
    setActiveConversation
} = chatSlice.actions;
export default chatSlice.reducer;