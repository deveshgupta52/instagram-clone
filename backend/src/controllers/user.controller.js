const jwt=require('jsonwebtoken')
const userModel = require('../models/user.model')
const followModel = require('../models/follow.model')

const updateUserLocationController=async(req,res)=>{
    
    const userId=req.user.id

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

    

    const userId=req.user.id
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


const followUserController=async(req,res)=>{
    const followerUsername=req.user.username
    const followeeUsername=req.params.username

    const isFolloweeExists=await userModel.findOne({
        username:followeeUsername
    })

    if(!isFolloweeExists){
        return res.status(404).json({
            message:"user you are trying to follow does not exist"
        })
    }

    if(followeeUsername==followerUsername){
        return res.status(400).json({
            message:"You cannot follow yourself"
        })
    }

    const isAlreadyFollowing= await followModel.findOne({
        follower:followerUsername,
        followee:followeeUsername
    })

    if(isAlreadyFollowing){
        return res.status(200).json({
            message:`You are already following ${followeeUsername}`
        })
    }

    const followRecord=await followModel.create({
        follower:followerUsername,
        followee:followeeUsername
    })

    res.status(201).json({
        message:`You are now following ${followeeUsername}`,
        follow:followRecord
    })

}

const unfollowUserController=async(req,res)=>{
    const followerUsername=req.user.username
    const followeeUsername=req.params.username

    const isUserFollowing=await followModel.findOne({
        follower:followerUsername,
        followee:followeeUsername
    })

    if(!isUserFollowing){
        return res.status(200).json({
            message:`You are not following ${followeeUsername}`
        })
    }

    await followModel.findByIdAndDelete(isUserFollowing._id)

    res.status(200).json({
        message:`You have unfollowed ${followeeUsername}`
    })
}


const followAcceptController=async (req,res)=>{
      const followeeUsername=req.user.username
      const followerUsername=req.params.username

      const followRequest=await followModel.findOne({
          follower:followerUsername,
          followee:followeeUsername

      })

      if(!followRequest){
        res.status(404).json({
            message:"follow request not found"
        })
      }

      const isPending= followRequest.status==="pending"

      if(!isPending){
        res.status(200).json({
            message:"There is no pending request "
        })
      }

      const followRecord=await followModel.findByIdAndUpdate(followRequest._id,{status:"accepted"},{new:true})

      res.status(200).json({
        message:"follow request accepted",
        followRecord
      })
}

const followRejectController=async (req,res)=>{
       const followeeUsername=req.user.username
      const followerUsername=req.params.username

      const followRequest=await followModel.findOne({
          follower:followerUsername,
          followee:followeeUsername

      })

      if(!followRequest){
        res.status(404).json({
            message:"follow request not found"
        })
      }

      const isPending= followRequest.status==="pending"

      if(!isPending){
        res.status(200).json({
            message:"There is no pending request "
        })
      }

      await followModel.findByIdAndDelete(followRequest._id)

      res.status(200).json({
        message:"follow request rejected",
        
      })
}


module.exports={updateUserLocationController,getNearbyUsersController,followUserController,unfollowUserController,followAcceptController,followRejectController}