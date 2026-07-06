const express = require('express');
const router = express.Router();
const { getUsers, getMessages, sendMessage } = require('../controllers/communityController');
const { protect } = require('../middleware/auth');

router.use(protect);
router.get('/users', getUsers);
router.get('/messages/:userId', getMessages);
router.post('/messages', sendMessage);

module.exports = router;
