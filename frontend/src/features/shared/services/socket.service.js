import { io } from "socket.io-client";

let socket = null;

export const connectSocket = () => {
    if (socket && socket.connected) return socket;

    socket = io("http://localhost:3000", {
        withCredentials: true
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
