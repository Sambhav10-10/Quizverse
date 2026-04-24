const mongoose = require('mongoose');

const leaderboardSchema = new mongoose.Schema(
    {
        email: {
            type: String,
            required: true,
            ref: 'User'
        },
        name: {
            type: String,
            required: true
        },
        totalScore: {
            type: Number,
            default: 0
        },
        quizzesAttempted: {
            type: Number,
            default: 0
        },
        averageScore: {
            type: Number,
            default: 0
        },
        accuracy: {
            type: Number,
            default: 0
        },
        eloRating: {
            type: Number,
            default: 1000
        },
        weeklyScore: {
            type: Number,
            default: 0
        },
        monthlyScore: {
            type: Number,
            default: 0
        },
        rank: {
            type: Number,
            default: 0
        },
        weeklyRank: {
            type: Number,
            default: 0
        },
        achievements: [
            {
                name: String,
                earnedAt: Date
            }
        ],
        lastQuizAttempt: Date,
        updatedAt: {
            type: Date,
            default: Date.now
        }
    },
    { timestamps: true }
);

module.exports = mongoose.model('Leaderboard', leaderboardSchema);
