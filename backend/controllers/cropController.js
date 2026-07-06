const Crop = require('../models/cropModel');

// @desc    Get all crops
// @route   GET /api/crops
// @access  Private
const getCrops = async (req, res) => {
    const crops = await Crop.find({ user: req.user.id });
    res.status(200).json(crops);
};

// @desc    Create new crop
// @route   POST /api/crops
// @access  Private
const createCrop = async (req, res) => {
    const { name } = req.body;

    if (!name) {
        res.status(400);
        throw new Error('Please add a crop name');
    }

    // Check if crop exists for user
    const cropExists = await Crop.findOne({ name, user: req.user.id });
    if (cropExists) {
        res.status(400);
        throw new Error('Crop already exists');
    }

    const crop = await Crop.create({
        name,
        user: req.user.id,
    });

    res.status(201).json(crop);
};

module.exports = {
    getCrops,
    createCrop,
};
