const Expense = require('../models/expenseModel');

// @desc    Get expenses
// @route   GET /api/expenses
// @access  Private
const getExpenses = async (req, res) => {
    const expenses = await Expense.find({ user: req.user.id })
        .populate('crop', 'name')
        .populate('season', 'name year')
        .sort({ date: -1 });
    res.status(200).json(expenses);
};

// @desc    Add expense
// @route   POST /api/expenses
// @access  Private
const addExpense = async (req, res) => {
    const { crop, season, category, amount, date, description } = req.body;

    if (!crop || !season || !category || !amount) {
        res.status(400);
        throw new Error('Please add all required fields');
    }

    const expense = await Expense.create({
        user: req.user.id,
        crop,
        season,
        category,
        amount,
        date,
        description,
    });

    res.status(201).json(expense);
};

// @desc    Update expense
// @route   PUT /api/expenses/:id
// @access  Private
const updateExpense = async (req, res) => {
    const expense = await Expense.findById(req.params.id);

    if (!expense) {
        res.status(404);
        throw new Error('Expense not found');
    }

    // Check for user
    if (!req.user) {
        res.status(401);
        throw new Error('User not found');
    }

    // Make sure the logged in user matches the expense user
    if (expense.user.toString() !== req.user.id) {
        res.status(401);
        throw new Error('User not authorized');
    }

    const updatedExpense = await Expense.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
    );

    res.status(200).json(updatedExpense);
};

// @desc    Delete expense
// @route   DELETE /api/expenses/:id
// @access  Private
const deleteExpense = async (req, res) => {
    const expense = await Expense.findById(req.params.id);

    if (!expense) {
        res.status(404);
        throw new Error('Expense not found');
    }

    // Check for user
    if (!req.user) {
        res.status(401);
        throw new Error('User not found');
    }

    // Make sure the logged in user matches the expense user
    if (expense.user.toString() !== req.user.id) {
        res.status(401);
        throw new Error('User not authorized');
    }

    await expense.deleteOne();

    res.status(200).json({ id: req.params.id });
};

module.exports = {
    getExpenses,
    addExpense,
    updateExpense,
    deleteExpense,
};
