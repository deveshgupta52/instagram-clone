

const registerLocationSocket = (io, socket) => {


    socket.on("start-location-tracking", (userId) => {
        socket.join("location-room");
        console.log(`${userId} joined location room`);
    });

    socket.on("stop-location-tracking", (userId) => {
        socket.leave("location-room");
        console.log(`${userId} left location room`);
    });

    socket.on("update-location", (data) => {
        console.log("Location updated:", data);
        socket.to("location-room").emit("user-location-updated", data);
    });
};

module.exports = registerLocationSocket;