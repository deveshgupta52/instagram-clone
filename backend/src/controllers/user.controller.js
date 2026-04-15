const jwt = require('jsonwebtoken')
const userModel = require('../models/user.model')
const followModel = require('../models/follow.model')
const NotificationModel = require('../models/notification.model')




// ✅ 1. Update User Location
const updateUserLocationController = async (req, res) => {
  try {
    const userId = req.user.id;
    const { latitude, longitude } = req.body;

    if (!latitude || !longitude) {
      return res.status(400).json({ message: "Latitude and Longitude required" });
    }

    const user = await userModel.findByIdAndUpdate(
      userId,
      {
        location: {
          type: "Point",
          coordinates: [longitude, latitude],
        },
      },
      { new: true }
    ).select("-password");

    res.status(200).json({
      message: "Location updated",
      user,
    });
  } catch (error) {
    res.status(500).json({ message: "Error updating location", error });
  }
};



// ✅ 2. Get Nearby Users (WITH FOLLOW LOGIC 🔥)
// ✅ 2. Get Nearby Users (WITH FOLLOW LOGIC 🔥)
const getNearbyUsersController = async (req, res) => {
  try {
    const { id: userId, username } = req.user;
    const { latitude, longitude } = req.query;

    if (!latitude || !longitude) {
      return res.status(400).json({ message: "Latitude and Longitude required" });
    }

    const lat = parseFloat(latitude);
    const lng = parseFloat(longitude);

    // 🔥 1. Get Nearby Users
    const nearbyUsers = await userModel.find({
      _id: { $ne: userId },
      location: {
        $near: {
          $geometry: {
            type: "Point",
            coordinates: [lng, lat],
          },
       
        },
      },
    }).select("-password");


    // 🔥 2. Get Following & Followers (Using username as followModel stores usernames)
    const following = await followModel.find({
      follower: username,
      status: "accepted",
    }).select("followee");

    const followers = await followModel.find({
      followee: username,
      status: "accepted",
    }).select("follower");


    // 🔥 3. Convert to arrays of usernames for easy inclusion check
    const followingUsernames = following.map((f) => f.followee);
    const followerUsernames = followers.map((f) => f.follower);


    // 🔥 4. Split Users & Add Online Status (CORE LOGIC 💯)
    const { onlineUsers } = require('../socket/server.socket');

    const followingUsers = [];
    const followerUsers = [];
    const unknownUsers = [];

    nearbyUsers.forEach((user) => {
      const id = user._id.toString();
      const currentUsername = user.username;
      
      // Add online status
      const userObj = user.toObject();
      userObj.isOnline = onlineUsers.has(id);

      if (followingUsernames.includes(currentUsername)) {
        followingUsers.push(userObj);
      } 
      else if (followerUsernames.includes(currentUsername)) {
        followerUsers.push(userObj);
      } 
      else {
        unknownUsers.push(userObj);
      }
    });

    res.status(200).json({
      message: "Nearby users fetched",
      followingUsers,
      followerUsers,
      unknownUsers,
    });

  } catch (error) {
    res.status(500).json({ message: "Error fetching users", error: error.message });
  }
};




const followUserController = async (req, res) => {
    const followerUsername = req.user.username
    const followeeUsername = req.params.username

    const isFolloweeExists = await userModel.findOne({
        username: followeeUsername
    })

    if (!isFolloweeExists) {
        return res.status(404).json({
            message: "user you are trying to follow does not exist"
        })
    }

    if (followeeUsername == followerUsername) {
        return res.status(400).json({
            message: "You cannot follow yourself"
        })
    }

    const isAlreadyFollowing = await followModel.findOne({
        follower: followerUsername,
        followee: followeeUsername
    })

    if (isAlreadyFollowing) {
        return res.status(200).json({
            message: `You are already following ${followeeUsername}`
        })
    }


    const followRecord = await followModel.create({
        follower: followerUsername,
        followee: followeeUsername,
        status: "accepted"
    })

    const notification = await NotificationModel.create({
        recipient: followeeUsername,
        sender: followerUsername,
        type: "follow"
    })

    res.status(201).json({
        message: `You are now following ${followeeUsername}`,
        follow: followRecord
    })

}

const getNotificationsController = async (req, res) => {
    try {
        const username = req.user.username;

        const notifications = await NotificationModel.aggregate([
            { $match: { recipient: username } },
            { $sort: { createdAt: -1 } },
            {
                $lookup: {
                    from: "users",
                    localField: "sender",
                    foreignField: "username",
                    as: "senderDetails"
                }
            },
            { $unwind: { path: "$senderDetails", preserveNullAndEmptyArrays: true } },
            {
                $lookup: {
                    from: "follows",
                    let: { senderName: "$sender", recipientName: "$recipient" },
                    pipeline: [
                        {
                            $match: {
                                $expr: {
                                    $and: [
                                        { $eq: ["$follower", "$$recipientName"] },
                                        { $eq: ["$followee", "$$senderName"] }
                                    ]
                                }
                            }
                        }
                    ],
                    as: "followStatus"
                }
            },
            {
                $addFields: {
                    senderProfileImage: "$senderDetails.profileImage",
                    isFollowing: { $gt: [{ $size: "$followStatus" }, 0] }
                }
            },
            {
                $project: {
                    senderDetails: 0,
                    followStatus: 0
                }
            }
        ]);

        res.status(200).json({
            message: "notifications fetched",
            notifications
        });
    } catch (error) {
        res.status(500).json({ message: "Server error", error: error.message });
    }
}

const unfollowUserController = async (req, res) => {
    const followerUsername = req.user.username
    const followeeUsername = req.params.username

    const isUserFollowing = await followModel.findOne({
        follower: followerUsername,
        followee: followeeUsername
    })

    if (!isUserFollowing) {
        return res.status(200).json({
            message: `You are not following ${followeeUsername}`
        })
    }

    await followModel.findByIdAndDelete(isUserFollowing._id)

    // Cleanup: Delete the corresponding follow notification
    await NotificationModel.findOneAndDelete({
        recipient: followeeUsername,
        sender: followerUsername,
        type: "follow"
    })

    res.status(200).json({
        message: `You have unfollowed ${followeeUsername}`
    })
}


const followAcceptController = async (req, res) => {
    const followeeUsername = req.user.username
    const followerUsername = req.params.username

    const followRequest = await followModel.findOne({
        follower: followerUsername,
        followee: followeeUsername

    })

    if (!followRequest) {
        res.status(404).json({
            message: "follow request not found"
        })
    }

    const isPending = followRequest.status === "pending"

    if (!isPending) {
        res.status(200).json({
            message: "There is no pending request "
        })
    }

    const followRecord = await followModel.findByIdAndUpdate(followRequest._id, { status: "accepted" }, { new: true })

    res.status(200).json({
        message: "follow request accepted",
        followRecord
    })
}

const followRejectController = async (req, res) => {
    const followeeUsername = req.user.username
    const followerUsername = req.params.username

    const followRequest = await followModel.findOne({
        follower: followerUsername,
        followee: followeeUsername

    })

    if (!followRequest) {
        res.status(404).json({
            message: "follow request not found"
        })
    }

    const isPending = followRequest.status === "pending"

    if (!isPending) {
        res.status(200).json({
            message: "There is no pending request "
        })
    }

    await followModel.findByIdAndDelete(followRequest._id)

    res.status(200).json({
        message: "follow request rejected",

    })
}

const searchUserController = async (req, res) => {
    const { q = "", page = 1 } = req.query
    const limit = 10
    const skip = (page - 1) * limit

    const users = await userModel.find({
        $or: [
            { username: { $regex: q, $options: "i" } },
            { $text: { $search: q } }
        ]


    }).skip(skip).limit(limit)

    res.status(200).json({
        message: "users fetched",
        users
    })
}

const getUserProfileController = async (req, res) => {
    try {
        const username = req.params.username
        const loggedInUser = req.user

        const user = await userModel.findOne({ username })
        if (!user) {
            return res.status(404).json({ message: "User not found" })
        }

        // Get user's posts with like counts
        const postModel = require('../models/post.model')
        const likeModel = require('../models/like.model')
        const rawPosts = await postModel.find({ user: user._id }).sort({ createdAt: -1 }).lean()
        const posts = await Promise.all(rawPosts.map(async (post) => {
            post.likesCount = await likeModel.countDocuments({ post: post._id })
            return post
        }))

        // Check if logged-in user follows this user
        const isOwnProfile = loggedInUser.username === username
        let isFollowing = false
        let followStatus = null

        if (!isOwnProfile) {
            const followRecord = await followModel.findOne({
                follower: loggedInUser.username,
                followee: username
            })
            if (followRecord) {
                isFollowing = true
                followStatus = followRecord.status
            }
        }

        // Get followers & following count
        const followersCount = await followModel.countDocuments({ followee: username, status: "accepted" })
        const followingCount = await followModel.countDocuments({ follower: username, status: "accepted" })

        res.status(200).json({
            message: "profile fetched",
            user,
            posts,
            isOwnProfile,
            isFollowing,
            followStatus,
            followersCount,
            followingCount
        })
    } catch (error) {
        res.status(500).json({ message: "Server error", error: error.message })
    }
}


const getFollowersController = async (req, res) => {
    try {
        const { username } = req.params
        const followers = await followModel.aggregate([
            { $match: { followee: username, status: "accepted" } },
            {
                $lookup: {
                    from: "users",
                    localField: "follower",
                    foreignField: "username",
                    as: "userDetails"
                }
            },
            { $unwind: "$userDetails" },
            {
                $project: {
                    _id: "$userDetails._id",
                    username: "$userDetails.username",
                    profileImage: "$userDetails.profileImage",
                    bio: "$userDetails.bio"
                }
            }
        ])

        res.status(200).json({
            message: "Followers fetched",
            users: followers
        })
    } catch (error) {
        res.status(500).json({ message: "Server error", error: error.message })
    }
}

const getFollowingController = async (req, res) => {
    try {
        const { username } = req.params
        const following = await followModel.aggregate([
            { $match: { follower: username, status: "accepted" } },
            {
                $lookup: {
                    from: "users",
                    localField: "followee",
                    foreignField: "username",
                    as: "userDetails"
                }
            },
            { $unwind: "$userDetails" },
            {
                $project: {
                    _id: "$userDetails._id",
                    username: "$userDetails.username",
                    profileImage: "$userDetails.profileImage",
                    bio: "$userDetails.bio"
                }
            }
        ])

        res.status(200).json({
            message: "Following fetched",
            users: following
        })
    } catch (error) {
        res.status(500).json({ message: "Server error", error: error.message })
    }
}

module.exports = {
    updateUserLocationController,
    getNearbyUsersController,
    followUserController,
    unfollowUserController,
    followAcceptController,
    followRejectController,
    searchUserController,
    getUserProfileController,
    getFollowersController,
    getFollowingController,
    getNotificationsController,
    updateUserLocationController,
    getNearbyUsersController,
}
