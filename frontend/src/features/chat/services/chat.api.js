import axios from 'axios';
import { API_URL } from '../../shared/services/apiConfig';

const API = axios.create({
    baseURL: `${API_URL}/chat`,
    withCredentials: true
});

export const getInbox = async () => {
    const response = await API.get('/inbox');
    return response.data;
};

export const getMessages = async (conversationId, page = 1) => {
    const response = await API.get(`/messages/${conversationId}?page=${page}`);
    return response.data;
};

export const sendMessage = async (receiverId, content) => {
    const response = await API.post('/send', { receiverId, content });
    return response.data;
};

export const markAsSeen = async (conversationId) => {
    const response = await API.put(`/seen/${conversationId}`);
    return response.data;
};
