import { io } from "socket.io-client";
import { BASE_URL } from "./apiConfig";

let socket = null;

export const connectSocket = (userId) => {
    if (socket && socket.connected) return socket;

    socket = io(BASE_URL, {
        withCredentials: true,
        query: { userId }
    });

    socket.on("connect", () => {
        console.log("socket.io client connected:", socket.id);
    });

    socket.on("disconnect", () => {
        console.log("socket.io client disconnected");
    });

    return socket;
};

export const disconnectSocket = () => {
    if (socket) {
        socket.disconnect();
        socket = null;
    }
};

export const getSocket = () => socket;
