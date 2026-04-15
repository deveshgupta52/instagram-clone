const mongoose = require('mongoose');

const conversationSchema = new mongoose.Schema({
    participants: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'users',
        required: true
    }],
    lastMessage: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'messages'
    },
    unreadCounts: {
        type: Map,
        of: Number,
        default: {}
    }
}, { timestamps: true });

// Ensure unique conversation for a pair of users
conversationSchema.index({ participants: 1 });

const conversationModel = mongoose.model('conversations', conversationSchema);

module.exports = conversationModel;
