const express=require('express')
const { createPostController, getPostController, getPostDetailsController, likePostController, unlikePostController } = require('../controllers/post.controller')
const postRouter=express.Router()
const multer=require('multer')
const identifyUser = require('../middlewares/auth.middleware')
const upload=multer({storage:multer.memoryStorage()})

postRouter.post('/',upload.single("chacha"),identifyUser,createPostController)
postRouter.get('/',identifyUser,getPostController)
postRouter.get('/details/:postid',identifyUser,getPostDetailsController)

postRouter.post('/like/:postid',identifyUser,likePostController)

postRouter.post('/unlike/:postid',identifyUser,unlikePostController)


module.exports=postRouter