const mongoose=require('mongoose')


const postSchema=new mongoose.Schema({
    caption:{
        type:String,
        default:""
    },
    imgUrl:{
        type:String,
        required:[true,"imgUrl is required"]
    },
    user:{
        ref:'users',
        type:mongoose.Schema.Types.ObjectId,
        required:[true,"userId is required for creating a post"]
    },
    unlockAt:{
        type:Date,
        default:null
    },
    visibleAt:{
        type:Date,
        required:[true,"visible date is required"]
    }
},{timestamps:true})


const postModel=mongoose.model("posts",postSchema)

module.exports=postModel