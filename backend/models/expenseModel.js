const mongoose = require('mongoose');

const expenseSchema = mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            required: true,
            ref: 'User',
        },
        crop: {
            type: mongoose.Schema.Types.ObjectId,
            required: true,
            ref: 'Crop',
        },
        season: {
            type: mongoose.Schema.Types.ObjectId,
            required: true,
            ref: 'Season',
        },
        category: {
            type: String,
            required: true,
            enum: ['Seed', 'Fertilizer', 'Pesticide', 'Labor', 'Equipment', 'Irrigation', 'Transport', 'Other'],
        },
        amount: {
            type: Number,
            required: true,
        },
        date: {
            type: Date,
            required: true,
            default: Date.now,
        },
        description: {
            type: String,
        },
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model('Expense', expenseSchema);
