const { Server } = require("socket.io");
const registerChatHandlers = require("./chat.socket");
const registerCommentSocket = require("./comment.socket");
const registerLocationSocket = require("./location.socket");

let io;
const onlineUsers = new Map(); // userId -> Set of socketIds

const initSocketServer = (httpServer) => {
    io = new Server(httpServer, {
        cors: {
            origin: process.env.NODE_ENV === 'production' 
                ? process.env.FRONTEND_URL 
                : (origin, callback) => callback(null, true), 
            credentials: true
        }
    })
    console.log("Socket server initialized")

    io.on("connection", (socket) => {
        const userId = socket.handshake.query.userId;

        // Handle User Connectivity (Global)
        if (userId && userId !== 'undefined') {
            if (!onlineUsers.has(userId)) {
                onlineUsers.set(userId, new Set());
            }
            onlineUsers.get(userId).add(socket.id);
            console.log(`User ${userId} connected`);

            // Broadcast online status
            io.emit("userStatus", { userId, status: "online" });
        }

        // Register Feature-specific Handlers
        registerChatHandlers(io, socket);
        registerCommentSocket(io, socket);
        registerLocationSocket(io, socket);

        socket.on("disconnect", () => {
            if (userId && onlineUsers.has(userId)) {
                onlineUsers.get(userId).delete(socket.id);
                if (onlineUsers.get(userId).size === 0) {
                    onlineUsers.delete(userId);
                    io.emit("userStatus", { userId, status: "offline" });
                }
            }
            console.log("A user disconnected", socket.id);
        });
    })
}

const getIo = () => {
    if (!io) {
        throw new Error("Socket server not initialized")
    }
    return io
}

module.exports = { initSocketServer, getIo, onlineUsers }