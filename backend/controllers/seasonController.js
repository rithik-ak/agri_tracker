const Season = require('../models/seasonModel');

// @desc    Get all seasons
// @route   GET /api/seasons
// @access  Private
const getSeasons = async (req, res) => {
    const seasons = await Season.find({ user: req.user.id });
    res.status(200).json(seasons);
};

// @desc    Create new season
// @route   POST /api/seasons
// @access  Private
const createSeason = async (req, res) => {
    const { name, year } = req.body;

    if (!name || !year) {
        res.status(400);
        throw new Error('Please add season name and year');
    }

    const season = await Season.create({
        name,
        year,
        user: req.user.id,
    });

    res.status(201).json(season);
};

module.exports = {
    getSeasons,
    createSeason,
};
