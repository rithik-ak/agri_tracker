const express = require('express');
const router = express.Router();
const { chat, getHistory } = require('../controllers/chatbotController');
const { protect } = require('../middleware/auth');

router.use(protect);
router.post('/chat', chat);
router.get('/history', getHistory);

module.exports = router;
