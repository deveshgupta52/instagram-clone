const express=require('express')
const { editProfileController } = require('../controllers/edit-profile.controller')
const identifyUser = require('../middlewares/auth.middleware')
const multer=require('multer')
const upload=multer({storage:multer.memoryStorage()})
const editProfileRouter=express.Router()

editProfileRouter.patch("/",identifyUser,upload.single('profileImage'),editProfileController)


module.exports=editProfileRouter