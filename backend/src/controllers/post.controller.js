const ImageKit=require('@imagekit/nodejs')
const {toFile}=require('@imagekit/nodejs')
const postModel=require('../models/post.model')
const jwt=require('jsonwebtoken');
const userModel = require('../models/user.model');
const likeModel = require('../models/like.model');
const { getIo } = require('../socket/server.socket');
const { uploadImage } = require('../utils/imagekit');
const commentModel = require('../models/comment.model');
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

const followModel = require('../models/follow.model');

const getFeedController = async (req, res) => {
    try {
        const user = req.user;
        const myUsername = user.username;

        // 1. Get lists of usernames the user follows and who follow them
        const following = await followModel.find({ follower: myUsername, status: "accepted" }).select("followee");
        const followingNames = following.map(f => f.followee);

        const followers = await followModel.find({ followee: myUsername, status: "accepted" }).select("follower");
        const followerNames = followers.map(f => f.follower);

        // 2. Use aggregation to fetch, prioritize, and filter posts
        const posts = await postModel.aggregate([
            {
                $lookup: {
                    from: "users",
                    localField: "user",
                    foreignField: "_id",
                    as: "userDetails"
                }
            },
            { $unwind: "$userDetails" },
            {
                $addFields: {
                    priority: {
                        $cond: {
                            if: { $eq: ["$userDetails.username", myUsername] },
                            then: 0,
                            else: {
                                $cond: {
                                    if: { $in: ["$userDetails.username", followingNames] },
                                    then: 1,
                                    else: {
                                        $cond: {
                                            if: { $in: ["$userDetails.username", followerNames] },
                                            then: 2,
                                            else: 3
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            },
            // Filter: Only include Self (0), Following (1), and Followers (2)
            { $match: { priority: { $lt: 3 } } },
            { $sort: { createdAt: -1, priority: 1 } },
            {
                $project: {
                    "userDetails.password": 0,
                    "userDetails.email": 0,
                    priority: 0
                }
            }
        ]);

        // 3. Add like status and count (Mapped for performance)
        const postsWithStats = await Promise.all(posts.map(async (post) => {
            const isLiked = await likeModel.findOne({
                user: myUsername,
                post: post._id
            });
            const likesCount = await likeModel.countDocuments({ post: post._id });
            const commentsCount = await commentModel.countDocuments({ postId: post._id });
            
            return {
                ...post,
                user: post.userDetails,
                isLiked: !!isLiked,
                likesCount,
                commentsCount
            };
        }));

        res.status(200).json({
            message: "post fetched successfully",
            posts: postsWithStats
        });
    } catch (error) {
        res.status(500).json({ message: "Server error", error: error.message });
    }
}

module.exports={createPostController,getPostController,getPostDetailsController,likePostController,unlikePostController,getFeedController}