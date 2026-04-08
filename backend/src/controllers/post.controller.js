const ImageKit=require('@imagekit/nodejs')
const {toFile}=require('@imagekit/nodejs')
const postModel=require('../models/post.model')
const jwt=require('jsonwebtoken');
const userModel = require('../models/user.model');
const likeModel = require('../models/like.model');
const { getIo } = require('../socket/server.socket');
const { uploadImage } = require('../utils/imagekit');
const client = new ImageKit({
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY, // This is the default and can be omitted
});


const createPostController=async(req,res)=>{

    const imgUrl = await uploadImage(req.file.buffer, 'post-image', 'insta-clone')



let visibleAt=new Date()
if(req.body.unlockAt){
   visibleAt = new Date(req.body.unlockAt);
}



 const post= await postModel.create({
  caption:req.body.caption,
  imgUrl:imgUrl,
  user:req.user.id,
  visibleAt,
  unlockAt:req.body.unlockAt||null
  
 })

 let userId=req.user.id

 const user=await userModel.findById(userId)

 const today=new Date()
 today.setHours(0,0,0,0)
if(!user.lastPostedAt){
  user.streakCount=1
  user.lastPostedAt = today;
}else{
  const last = new Date(user.lastPostedAt);
      last.setHours(0, 0, 0, 0);

      const diff = (today - last) / (1000 * 60 * 60 * 24);

        if (diff === 1) {
        user.streakCount += 1;
        user.lastPostedAt = today;
      } else if (diff > 1) {
        user.streakCount = 1;
        user.lastPostedAt = today;
      }
    }

    
    await user.save();



 
 res.status(201).json({
  message:"post created",
  post
 })
   
}

const getPostController=async(req,res)=>{
  
  
   const posts=await postModel.find({user:req.user.id})


   return res.status(200).json({
    message:"post fetched sucessfully",
    posts
   })
}

const getPostDetailsController=async(req,res)=>{
  
  const userId=req.user.id
const postId=req.params.postid

  const post=await postModel.findById(postId)

  if(!post){
  return  res.status(404).json({
      message:"post not found"
    })
  }

  const isValidUser= post.user.toString()===userId
//  const isValidUser= post.user.equals(userId)
  

  if(!isValidUser){
    return res.status(403).json({
      message:"Forbidden Content"
    })
  }

  return res.status(200).json({
    message:"post fetched success",
    post
  })


}

const likePostController=async(req,res)=>{
        const username=req.user.username
        const postId=req.params.postid

        const post=await postModel.findById(postId)

        if(!post){
          return res.status(404).json({
            message:"you are trying to like post that does not exists"
          })
        }

       const like= await likeModel.create({
          post:postId,
          user:username
        })

        const likesCount=await likeModel.countDocuments({post:postId})

        getIo().to("feed").emit("postLiked",{
          postId,
          likesCount
        })

        res.status(201).json({
          message:"post liked successfully",
          like,
          likesCount
        })
}

const unlikePostController=async(req,res)=>{
  const username=req.user.username
  const postId=req.params.postid

  const like=await likeModel.findOne({
    post:postId,
    user:username
  })

  if(!like){
    return res.status(404).json({
      message:"like not found"
    })
  }
    await likeModel.findByIdAndDelete(like._id)

    const likesCount=await likeModel.countDocuments({post:postId})

    getIo().to("feed").emit("postLiked",{
      postId,
      likesCount
    })

    res.status(200).json({
      message:"post unlike successfully",
      likesCount
    })
}

const getFeedController=async(req,res)=>{
  const user=req.user
  console.log(user)
      const posts=await Promise.all((await postModel.find().sort({ createdAt: -1 }).populate("user").lean())
       .map(async (post)=>{
            const isLiked=await likeModel.findOne({
              user:user.username,
              post:post._id
            })
          post.isLiked= !!isLiked
          post.likesCount=await likeModel.countDocuments({post:post._id})
         return post
       }))
      
      res.status(200).json({
        message:"post fetched successfully",
        posts
      })
}

module.exports={createPostController,getPostController,getPostDetailsController,likePostController,unlikePostController,getFeedController}