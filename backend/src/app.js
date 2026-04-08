const express=require('express')
const authRouter = require('./routes/auth.routes')
const cookieParser=require('cookie-parser')
const postRouter = require('./routes/post.route')
const userRouter = require('./routes/user.route')
const cors=require('cors')
const app=express()
app.use(cors())
app.use(express.json())
app.use(cookieParser())

app.use('/api/auth',authRouter)
app.use('/api/posts',postRouter)
app.use('/api/users',userRouter)

module.exports=app