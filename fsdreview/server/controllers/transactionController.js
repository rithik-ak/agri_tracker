const Transaction = require('../models/Transaction');

const getTransactions = async (req, res) => {
  try {
    const { type, category, month, year } = req.query;
    const filter = { userId: req.user._id };
    if (type) filter.type = type;
    if (category) filter.category = category;
    if (month && year) {
      const start = new Date(year, month - 1, 1);
      const end = new Date(year, month, 0, 23, 59, 59);
      filter.date = { $gte: start, $lte: end };
    } else if (year) {
      filter.date = { $gte: new Date(year, 0, 1), $lte: new Date(year, 11, 31, 23, 59, 59) };
    }
    const transactions = await Transaction.find(filter).sort({ date: -1 });
    res.json(transactions);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const createTransaction = async (req, res) => {
  try {
    const { title, amount, type, category, date, notes } = req.body;
    const transaction = await Transaction.create({
      userId: req.user._id, title, amount, type, category, date, notes
    });
    res.status(201).json(transaction);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const updateTransaction = async (req, res) => {
  try {
    const transaction = await Transaction.findOneAndUpdate(
      { _id: req.params.id, userId: req.user._id },
      req.body,
      { new: true }
    );
    if (!transaction) return res.status(404).json({ message: 'Transaction not found' });
    res.json(transaction);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const deleteTransaction = async (req, res) => {
  try {
    const transaction = await Transaction.findOneAndDelete({ _id: req.params.id, userId: req.user._id });
    if (!transaction) return res.status(404).json({ message: 'Transaction not found' });
    res.json({ message: 'Transaction deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const getSummary = async (req, res) => {
  try {
    const userId = req.user._id;
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);

    const [allTime, monthly, monthlyExpense, monthlyIncome] = await Promise.all([
      Transaction.aggregate([
        { $match: { userId } },
        { $group: { _id: '$type', total: { $sum: '$amount' } } }
      ]),
      Transaction.aggregate([
        { $match: { userId, date: { $gte: startOfMonth } } },
        { $group: { _id: '$type', total: { $sum: '$amount' } } }
      ]),
      Transaction.find({ userId, type: 'expense', date: { $gte: startOfMonth } }).sort({ date: -1 }).limit(5),
      Transaction.find({ userId, type: 'income', date: { $gte: startOfMonth } }).sort({ date: -1 }).limit(5),
    ]);

    const totals = { income: 0, expense: 0 };
    allTime.forEach(t => { totals[t._id] = t.total; });
    const monthlyTotals = { income: 0, expense: 0 };
    monthly.forEach(t => { monthlyTotals[t._id] = t.total; });

    res.json({
      totalIncome: totals.income,
      totalExpense: totals.expense,
      totalProfit: totals.income - totals.expense,
      monthlyIncome: monthlyTotals.income,
      monthlyExpense: monthlyTotals.expense,
      monthlyProfit: monthlyTotals.income - monthlyTotals.expense,
      recentExpenses: monthlyExpense,
      recentIncome: monthlyIncome,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const getMonthlyAnalytics = async (req, res) => {
  try {
    const year = parseInt(req.query.year) || new Date().getFullYear();
    const data = await Transaction.aggregate([
      { $match: { userId: req.user._id, date: { $gte: new Date(year, 0, 1), $lte: new Date(year, 11, 31) } } },
      { $group: { _id: { month: { $month: '$date' }, type: '$type' }, total: { $sum: '$amount' } } },
      { $sort: { '_id.month': 1 } }
    ]);

    const months = Array.from({ length: 12 }, (_, i) => ({
      month: i + 1, income: 0, expense: 0
    }));
    data.forEach(({ _id, total }) => {
      months[_id.month - 1][_id.type] = total;
    });
    months.forEach(m => { m.profit = m.income - m.expense; });
    res.json(months);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getTransactions, createTransaction, updateTransaction, deleteTransaction, getSummary, getMonthlyAnalytics };
