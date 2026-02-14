const ImageKit=require('@imagekit/nodejs')
const {toFile}=require('@imagekit/nodejs')
const postModel=require('../models/post.model')
const jwt=require('jsonwebtoken')
const client = new ImageKit({
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY, // This is the default and can be omitted
});


const createPostController=async(req,res)=>{

    
    const file=await client.files.upload({
        file:await toFile(Buffer.from(req.file.buffer),'file'),
        fileName:'image',
        folder:"insta-clone"

    
})

const token=req.cookies.token

if(!token){
  return res.status(401).json({
    messae:"token not provided unauthorized access"
  })
}
const decoded= jwt.verify(token,process.env.JWT_SECRET)


 const post= await postModel.create({
  caption:req.body.caption,
  imgUrl:file.url,
  user:decoded.id
  
 })

 
 res.status(201).json({
  message:"post created",
  post
 })
   
}


module.exports={createPostController}