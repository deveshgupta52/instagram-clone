const express = require("express");
const identifyUser = require("../middlewares/auth.middleware.js");
const { createCommentController, likeCommentController, getCommentsController } = require("../controllers/comment.controller.js");

const commentRouter=express.Router();

commentRouter.post("/create",identifyUser,createCommentController)
commentRouter.post("/like",identifyUser,likeCommentController)
commentRouter.get("/post/:postId",identifyUser,getCommentsController)
module.exports=commentRouter