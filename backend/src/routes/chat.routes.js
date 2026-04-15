const express = require('express');
const identifyUser = require('../middlewares/auth.middleware');
const { getConversations, getMessages, sendMessage, markAsSeen } = require('../controllers/chat.controller');

const chatRouter = express.Router();

chatRouter.use(identifyUser); // All chat routes are private

chatRouter.get('/inbox', getConversations);
chatRouter.get('/messages/:conversationId', getMessages);
chatRouter.post('/send', sendMessage);
chatRouter.put('/seen/:conversationId', markAsSeen);

module.exports = chatRouter;
