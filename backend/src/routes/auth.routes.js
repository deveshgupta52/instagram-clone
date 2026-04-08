const express=require('express')
const identifyUser=require('../middlewares/auth.middleware')

const { registerController, loginController, getMeController } = require('../controllers/auth.controller')
const authRouter=express.Router()

authRouter.post('/register',registerController)
authRouter.post('/login',loginController)

/**
 * @route Get /api/auth/get-me
 * @desc Get currently logged in user info
 * @type Private
 */
authRouter.get('/get-me',identifyUser,getMeController)


module.exports=authRouter