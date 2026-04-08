const express=require('express')
const { updateUserLocationController, getNearbyUsersController, followUserController, unfollowUserController, followAcceptController, followRejectController } = require('../controllers/user.controller')
const userRouter=express.Router()
const identifyUser=require('../middlewares/auth.middleware')

userRouter.patch('/location',identifyUser,updateUserLocationController)
userRouter.get('/nearby',identifyUser,getNearbyUsersController)
userRouter.post('/follow/:username',identifyUser,followUserController)
userRouter.post('/unfollow/:username',identifyUser,unfollowUserController)

userRouter.patch('/followAccept/:username',identifyUser,followAcceptController)
userRouter.post('/followReject/:username',identifyUser,followRejectController)


module.exports=userRouter