const express=require('express')
const { updateUserLocationController, getNearbyUsersController } = require('../controllers/user.controller')
const userRouter=express.Router()

userRouter.patch('/location',updateUserLocationController)
userRouter.get('/nearby',getNearbyUsersController)


module.exports=userRouter