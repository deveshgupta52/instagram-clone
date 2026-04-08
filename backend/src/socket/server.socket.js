const { Server } = require("socket.io");

let io;

const initSocketServer=(httpServer)=>{
     io=new Server(httpServer,{
        cors:{
            origin:"http://localhost:5173",
            credentials:true
        }
    })
    console.log("socket server initialized")
    io.on("connection",(socket)=>{

        console.log("a user connected",socket.id)
        socket.join("feed");
        
    })
}

const getIo=()=>{
    if(!io){
        throw new Error("Socket server not initialized")
    }
    return io
}

module.exports={initSocketServer,getIo}