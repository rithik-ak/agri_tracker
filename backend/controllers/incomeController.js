const Income = require('../models/incomeModel');

// @desc    Get incomes
// @route   GET /api/incomes
// @access  Private
const getIncomes = async (req, res) => {
    const incomes = await Income.find({ user: req.user.id })
        .populate('crop', 'name')
        .populate('season', 'name year')
        .sort({ date: -1 });
    res.status(200).json(incomes);
};

// @desc    Add income
// @route   POST /api/incomes
// @access  Private
const addIncome = async (req, res) => {
    const { crop, season, source, amount, date, description } = req.body;

    if (!crop || !season || !source || !amount) {
        res.status(400);
        throw new Error('Please add all required fields');
    }

    const income = await Income.create({
        user: req.user.id,
        crop,
        season,
        source,
        amount,
        date,
        description,
    });

    res.status(201).json(income);
};

// @desc    Update income
// @route   PUT /api/incomes/:id
// @access  Private
const updateIncome = async (req, res) => {
    const income = await Income.findById(req.params.id);

    if (!income) {
        res.status(404);
        throw new Error('Income not found');
    }

    if (!req.user) {
        res.status(401);
        throw new Error('User not found');
    }

    if (income.user.toString() !== req.user.id) {
        res.status(401);
        throw new Error('User not authorized');
    }

    const updatedIncome = await Income.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
    );

    res.status(200).json(updatedIncome);
};

// @desc    Delete income
// @route   DELETE /api/incomes/:id
// @access  Private
const deleteIncome = async (req, res) => {
    const income = await Income.findById(req.params.id);

    if (!income) {
        res.status(404);
        throw new Error('Income not found');
    }

    if (!req.user) {
        res.status(401);
        throw new Error('User not found');
    }

    if (income.user.toString() !== req.user.id) {
        res.status(401);
        throw new Error('User not authorized');
    }

    await income.deleteOne();

    res.status(200).json({ id: req.params.id });
};

module.exports = {
    getIncomes,
    addIncome,
    updateIncome,
    deleteIncome,
};
