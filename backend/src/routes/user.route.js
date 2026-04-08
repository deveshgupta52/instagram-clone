const express=require('express')
const { updateUserLocationController, getNearbyUsersController, followUserController, unfollowUserController, followAcceptController, followRejectController, searchUserController, getUserProfileController, getFollowersController, getFollowingController, getNotificationsController } = require('../controllers/user.controller')
const userRouter=express.Router()
const identifyUser=require('../middlewares/auth.middleware')

userRouter.patch('/location',identifyUser,updateUserLocationController)
userRouter.get('/nearby',identifyUser,getNearbyUsersController)
userRouter.post('/follow/:username',identifyUser,followUserController)
userRouter.post('/unfollow/:username',identifyUser,unfollowUserController)

userRouter.patch('/followAccept/:username',identifyUser,followAcceptController)
userRouter.post('/followReject/:username',identifyUser,followRejectController)
userRouter.get('/search-user',identifyUser,searchUserController)
userRouter.get('/profile/:username',identifyUser,getUserProfileController)
userRouter.get('/followers/:username',identifyUser,getFollowersController)
userRouter.get('/following/:username',identifyUser,getFollowingController)
userRouter.get('/notifications',identifyUser,getNotificationsController)

module.exports=userRouter