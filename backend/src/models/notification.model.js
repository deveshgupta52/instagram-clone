const mongoose = require("mongoose");

const notificationSchema = new mongoose.Schema({
  recipient: {
    type: String,
    required: true
  },

  sender: {
    type: String,
    required: true
  },

  type: {
    type: String,
    enum: ["follow", "like", "comment", "message"],
    required: true
  },

  post: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Post",
    default: null
  },

  isRead: {
    type: Boolean,
    default: false
  }

}, { timestamps: true });

const NotificationModel= mongoose.model("Notification", notificationSchema);

module.exports = NotificationModel;