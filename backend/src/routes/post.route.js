const express=require('express')
const { createPostController, getPostController, getPostDetailsController, likePostController, unlikePostController, getFeedController } = require('../controllers/post.controller')
const postRouter=express.Router()
const multer=require('multer')
const identifyUser = require('../middlewares/auth.middleware')
const upload=multer({storage:multer.memoryStorage()})

postRouter.post('/',upload.single("chacha"),identifyUser,createPostController)

/**
 * @route GET /api/posts/
 * @desc returns all the post created by a user
 */
postRouter.get('/',identifyUser,getPostController)

/**
 * @route GET /api/posts/feed
 * @desc get all the post created in database
 * @access private
 */

postRouter.get('/feed',identifyUser,getFeedController)

/**
 * @route GET /api/posts/details/:postid
 * @desc get all the post created in database
 * @access private
 */

postRouter.get('/details/:postid',identifyUser,getPostDetailsController)

postRouter.post('/like/:postid',identifyUser,likePostController)

postRouter.post('/unlike/:postid',identifyUser,unlikePostController)


module.exports=postRouter