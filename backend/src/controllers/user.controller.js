const jwt=require('jsonwebtoken')
const userModel = require('../models/user.model')

const updateUserLocationController=async(req,res)=>{
    const token=req.cookies.token

    if(!token){
        return res.status(401).json({
            message:"Token not found. Unauthorized access"
        })
    }

    let decoded

    try{
        decoded=jwt.verify(token,process.env.JWT_SECRET)
    }catch(err){
        return res.status(401).json({
            message:"Unauthorized access"
        })
    }

    const userId=decoded.id

    const {latitude,longitude}=req.body

    const user=await userModel.findByIdAndUpdate(
        userId,
        {
            location:{
                type:'Point',
                coordinates:[longitude,latitude]
            }
        },
        {new:true}
    )

    res.status(200).json({
        message:"location updated",
        user
    })
}


const getNearbyUsersController=async(req,res)=>{

      const token=req.cookies.token

    if(!token){
        return res.status(401).json({
            message:"Token not found. Unauthorized access"
        })
    }

    let decoded

    try{
        decoded=jwt.verify(token,process.env.JWT_SECRET)
    }catch(err){
        return res.status(401).json({
            message:"Unauthorized access"
        })
    }

    const userId=decoded.id
    const {latitude,longitude}=req.query

    const users = await userModel.find({
  location: {
    $near: {
      $geometry: {
        type: 'Point',
        coordinates: [parseFloat(longitude), parseFloat(latitude)]
      },
      $maxDistance: 40000
    }
  }
});

res.status(200).json({
    message:"nearby users fetched",
    users
})


}

module.exports={updateUserLocationController,getNearbyUsersController}