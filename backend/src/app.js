const express=require('express')
const authRouter = require('./routes/auth.routes')
const cookieParser=require('cookie-parser')
const postRouter = require('./routes/post.route')
const userRouter = require('./routes/user.route')
const cors=require('cors')
const editProfileRouter = require('./routes/edit-profile.routes')
const app=express()
app.use(cors({
    credentials:true,
    origin:"http://localhost:5173"
}))
app.use(express.json())
app.use(cookieParser())



app.use('/api/auth',authRouter)
app.use('/api/posts',postRouter)
app.use('/api/users',userRouter)
app.use('/api/edit-profile',editProfileRouter)

module.exports=app