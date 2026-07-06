const express = require('express');
const router = express.Router();
const { getCrops, createCrop } = require('../controllers/cropController');
const { protect } = require('../middleware/authMiddleware');

router.route('/').get(protect, getCrops).post(protect, createCrop);

module.exports = router;
