const express=require('express')
const identifyUser=require('../middlewares/auth.middleware')

const { registerController, loginController, getMeController, checkUsernameAvailabilityController, logoutController } = require('../controllers/auth.controller')
const authRouter=express.Router()

authRouter.post('/register',registerController)
authRouter.post('/login',loginController)

/**
 * @route Get /api/auth/check-username/:username
 * @desc Check if username is available
 * @type Public
 */
authRouter.get('/check-username/:username', checkUsernameAvailabilityController)

/**
 * @route Get /api/auth/get-me
 * @desc Get currently logged in user info
 * @type Private
 */
authRouter.get('/get-me',identifyUser,getMeController)

authRouter.post('/logout',identifyUser,logoutController)


module.exports=authRouter