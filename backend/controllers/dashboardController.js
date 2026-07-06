const Expense = require('../models/expenseModel');
const Income = require('../models/incomeModel');

// @desc    Get dashboard data
// @route   GET /api/dashboard
// @access  Private
const getDashboardData = async (req, res) => {
    const userId = req.user.id;

    // Total Expenses
    const totalExpenses = await Expense.aggregate([
        { $match: { user: req.user._id } },
        { $group: { _id: null, total: { $sum: '$amount' } } },
    ]);

    // Total Income
    const totalIncome = await Income.aggregate([
        { $match: { user: req.user._id } },
        { $group: { _id: null, total: { $sum: '$amount' } } },
    ]);

    // Category-wise Breakdown
    const expenseByCategory = await Expense.aggregate([
        { $match: { user: req.user._id } },
        { $group: { _id: '$category', total: { $sum: '$amount' } } },
    ]);

    // Monthly Expenses (for current year or general trend)
    const monthlyExpenses = await Expense.aggregate([
        { $match: { user: req.user._id } },
        {
            $group: {
                _id: { $month: "$date" },
                total: { $sum: "$amount" }
            }
        },
        { $sort: { "_id": 1 } }
    ]);

    const monthlyIncome = await Income.aggregate([
        { $match: { user: req.user._id } },
        {
            $group: {
                _id: { $month: "$date" },
                total: { $sum: "$amount" }
            }
        },
        { $sort: { "_id": 1 } }
    ]);

    res.status(200).json({
        totalExpenses: totalExpenses[0]?.total || 0,
        totalIncome: totalIncome[0]?.total || 0,
        netProfit: (totalIncome[0]?.total || 0) - (totalExpenses[0]?.total || 0),
        expenseByCategory,
        monthlyExpenses,
        monthlyIncome
    });
};

module.exports = { getDashboardData };
