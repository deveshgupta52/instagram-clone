const conversationModel = require('../models/conversation.model');
const messageModel = require('../models/message.model');
const { getIo } = require('../socket/server.socket');

const getConversations = async (req, res) => {
    try {
        const userId = req.user.id; // Corrected from req.userId
        const conversations = await conversationModel.find({
            participants: { $in: [userId] }
        })
        .populate('participants', 'username profileImage')
        .populate('lastMessage')
        .sort({ updatedAt: -1 });

        res.status(200).json({
            success: true,
            conversations
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

const getMessages = async (req, res) => {
    try {
        const { conversationId } = req.params;
        const { page = 1, limit = 20 } = req.query;

        const messages = await messageModel.find({ conversationId })
            .sort({ createdAt: -1 })
            .skip((page - 1) * limit)
            .limit(parseInt(limit));

        res.status(200).json({
            success: true,
            messages: messages.reverse(),
            currentPage: page
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

const sendMessage = async (req, res) => {
    try {
        const senderId = req.user.id; // Corrected from req.userId
        const { receiverId, content, messageType = 'text' } = req.body;

        if (!receiverId || !content) {
            return res.status(400).json({ success: false, message: "Receiver ID and content are required" });
        }

        // Find or create conversation
        const participants = [senderId, receiverId].sort();
        let conversation = await conversationModel.findOne({
            participants: { $all: participants, $size: 2 }
        });

        if (!conversation) {
            conversation = await conversationModel.create({
                participants
            });
        }

        const newMessage = await messageModel.create({
            conversationId: conversation._id,
            senderId,
            content,
            messageType
        });

        // Update conversation's last message
        conversation.lastMessage = newMessage._id;
        await conversation.save();

        // Socket emission
        const io = getIo();
        io.to(conversation._id.toString()).emit('newMessage', newMessage);

        res.status(201).json({
            success: true,
            message: newMessage
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

const markAsSeen = async (req, res) => {
    try {
        const { conversationId } = req.params;
        const userId = req.user.id; // Corrected from req.userId

        await messageModel.updateMany(
            { conversationId, senderId: { $ne: userId }, status: { $ne: 'seen' } },
            { $set: { status: 'seen' } }
        );

        const io = getIo();
        io.to(conversationId).emit('messagesSeen', { conversationId, userId });

        res.status(200).json({ success: true });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

module.exports = {
    getConversations,
    getMessages,
    sendMessage,
    markAsSeen
};
