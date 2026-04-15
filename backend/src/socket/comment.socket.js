const registerCommentSocket=(io,socket)=>{
    socket.on("joinPostRoom",(postId)=>{
        socket.join(postId)
        console.log(`User ${socket.id} joined post room ${postId}`)
    })
    socket.on("leavePostRoom",(postId)=>{
        socket.leave(postId)
        console.log(`User ${socket.id} left post room ${postId}`)
    })
 
}

module.exports=registerCommentSocket