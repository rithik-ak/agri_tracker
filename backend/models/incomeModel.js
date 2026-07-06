const mongoose = require('mongoose');

const incomeSchema = mongoose.Schema(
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
        source: {
            type: String, // e.g., "Market Sales", "Contract Farming"
            required: true,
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

module.exports = mongoose.model('Income', incomeSchema);
