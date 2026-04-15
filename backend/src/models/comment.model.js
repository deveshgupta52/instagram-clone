const mongoose = require("mongoose");

const commentSchema=new mongoose.Schema({
    postId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Post",
        required:true
    },
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"users",
        required:true
    },
    parentId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Comment",
        default:null
    },  
    rootId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Comment",
        default:null
    },
    content:{
        type:String,
        required:true
    },
    replyCount:{
        type:Number,
        default:0
    },
    likesCount:{
        type:Number,
        default:0
    },
 
},{timestamps:true})

const commentModel=mongoose.model("Comment",commentSchema)
module.exports=commentModel