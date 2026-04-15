const userModel = require('../models/user.model')
const crypto=require('crypto')
const bcrypt=require('bcryptjs')
const jwt=require('jsonwebtoken')

const registerController= async(req,res)=>{
   const {username,email,password,bio,profileImage}=req.body

   const isUserAlreadyExists=await userModel.findOne({
    $or:[
        {email},
        {username}
    ]
   })

   if(isUserAlreadyExists){
    return res.status(409).json({
        message:"user already exist"
    })
   }

//    const hashedPassword=crypto.createHash('sha-256').update(password).digest('hex')
const hashedPassword=await bcrypt.hash(password,10)

   const user=await userModel.create({
    username,
    _id:user._id,
    email,
    password:hashedPassword,
    bio,
    profileImage
   })


   const token=jwt.sign({id:user._id,username:user.username},process.env.JWT_SECRET,{expiresIn:'1h'})

   res.cookie("token", token, {
       httpOnly: true,
       secure: true,
       sameSite: 'none',
       maxAge: 24 * 60 * 60 * 1000
   })

   res.status(201).json({
    message:"user created",
    user,
    token
   })




}


const loginController=async(req,res)=>{
    const {username,email,password}=req.body

    const user=await userModel.findOne({
        $or:[
            {email},
            {username}
        ]
    }).select("+password")

    if(!user){
        return res.status(404).json({
            message:"user not found"
        })
    }

    // const hash=crypto.createHash('sha-256').update(password).digest('hex')
    

    // const isPasswordValid= user.password===hash

    const isPasswordValid=await bcrypt.compare(password,user.password)

    if(!isPasswordValid){
        return res.status(401).json({
            message:"password invalid"
        })
    }

    const token=jwt.sign({id:user._id,username:user.username},process.env.JWT_SECRET,{expiresIn:'1d'})

    res.cookie("token", token, {
        httpOnly: true,
        secure: true,
        sameSite: 'none',
        maxAge: 24 * 60 * 60 * 1000
    })

    res.status(200).json({
        message:"user logged in",
        user:{
            _id:user._id,
            username:user.username,
            email:user.email,
            bio:user.bio,
            profileImage:user.profileImage
        }
    })

}

const getMeController=async (req,res)=>{
        const userId=req.user.id

        const user=await userModel.findById(userId)

        if(!user){
            res.status(404).json({
                message:"user not found"
            })
        }

        res.status(200).json({
            user:{
                _id:user._id,
                username:user.username,
                email:user.email,
                bio:user.bio,
                profileImage:user.profileImage
            }
        })
}

const checkUsernameAvailabilityController = async (req, res) => {
    try {
        const { username } = req.params;
        if (!username) {
            return res.status(400).json({ message: "Username is required" });
        }

        const user = await userModel.findOne({ username });
        if (user) {
            return res.status(200).json({ available: false, message: "Username is already taken" });
        }

        return res.status(200).json({ available: true, message: "Username is available" });
    } catch (error) {
        console.error("Check username error:", error);
        return res.status(500).json({ message: "Internal server error" });
    }
}

const logoutController=async (req,res)=>{
    res.clearCookie("token", {
        httpOnly: true,
        secure: true,
        sameSite: 'none'
    })
    res.status(200).json({
        message:"user logged out"
    })
}


module.exports={loginController,registerController,getMeController,checkUsernameAvailabilityController,logoutController}