const express = require('express');
const router = express.Router();
const { getSeasons, createSeason } = require('../controllers/seasonController');
const { protect } = require('../middleware/authMiddleware');

router.route('/').get(protect, getSeasons).post(protect, createSeason);

module.exports = router;
