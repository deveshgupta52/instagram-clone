const commentModel = require("../models/comment.model");
const { getIo } = require("../socket/server.socket");

 const createCommentController = async (req, res) => {
    try {
        const { postId, content, parentId } = req.body;
        const userId = req.user.id;

        let rootId = null;

        if (parentId) {
            const parentComment = await commentModel.findById(parentId);

            if (!parentComment) {
                return res.status(404).json({ message: "Parent comment not found" });
            }

            rootId = parentComment.rootId || parentComment._id;
        }

        const comment = await commentModel.create({
            postId,
            userId,
            content,
            parentId: parentId || null,
            rootId
        });

        // Populate user details before emitting to socket
        await comment.populate("userId", "username profileImage");

        const io = getIo();
        io.to(postId).emit("commentAdded",{postId,comment})

        // If it's a root comment → set rootId = self
        if (!parentId) {
            comment.rootId = comment._id;
            await comment.save();
        }

        res.status(201).json({
            message: parentId ? "Reply created" : "Comment created",
            comment
        });

    } catch (err) {
        res.status(500).json({
            message: "Internal server error"
         
        });
    }
};
 const likeCommentController=async(req,res)=>{
    try{
        const {commentId}=req.body
        const userId=req.user.id
        const comment=await commentModel.findById(commentId)
        if(!comment){
            return res.status(404).json({message:"Comment not found"})
        }
        comment.likesCount++
        await comment.save()
        res.status(200).json({
            message:"Comment liked successfully",
            comment
        })
    }catch(err){
        res.status(500).json({
            message:"Internal server error"
        })
    }
}

const getCommentsController=async(req,res)=>{
    try{
        const {postId}=req.params
        const comments=await commentModel.find({postId}).populate("userId","username profileImage")
        res.status(200).json({
            message:"Comments fetched successfully",
            comments
        })
    }catch(err){
        res.status(500).json({
            message:"Internal server error",
               
        })
    }
}

module.exports={createCommentController,likeCommentController,getCommentsController}