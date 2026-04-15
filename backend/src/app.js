const express=require('express')
const authRouter = require('./routes/auth.routes')
const cookieParser=require('cookie-parser')
const postRouter = require('./routes/post.route')
const userRouter = require('./routes/user.route')
const cors=require('cors')
const editProfileRouter = require('./routes/edit-profile.routes')
const chatRouter = require('./routes/chat.routes')
const commentRouter = require('./routes/comment.routes')
const app=express()
app.use(cors({
    credentials:true,
    origin: process.env.NODE_ENV === 'production' 
        ? process.env.FRONTEND_URL 
        : (origin, callback) => callback(null, true)
}))
app.use(express.json())
app.use(cookieParser())



app.use('/api/auth',authRouter)
app.use('/api/posts',postRouter)
app.use('/api/users',userRouter)
app.use('/api/edit-profile',editProfileRouter)
app.use('/api/chat', chatRouter)
app.use('/api/comment', commentRouter)

module.exports=app