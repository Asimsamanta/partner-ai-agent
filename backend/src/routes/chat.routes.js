const express = require('express');
const { handleChatMessage } = require('../controllers/chat.controller');

const router = express.Router();

// POST /api/chat/message
router.post('/message', handleChatMessage);

module.exports = router;
