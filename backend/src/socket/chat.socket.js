const registerChatHandlers = (io, socket) => {
    // Join conversation room
    socket.on("joinChat", (conversationId) => {
        socket.join(conversationId);
        console.log(`Socket ${socket.id} joined room ${conversationId}`);
    });

    // Leave conversation room
    socket.on("leaveChat", (conversationId) => {
        socket.leave(conversationId);
        console.log(`Socket ${socket.id} left room ${conversationId}`);
    });

    // Typing indicators
    socket.on("typing", ({ conversationId, userId }) => {
        socket.to(conversationId).emit("userTyping", { conversationId, userId });
    });

    socket.on("stopTyping", ({ conversationId, userId }) => {
        socket.to(conversationId).emit("userStopTyping", { conversationId, userId });
    });
};

module.exports = registerChatHandlers;
