const mongoose = require('mongoose');

const analyticsSchema = new mongoose.Schema(
    {
        email: {
            type: String,
            required: true,
            ref: 'User'
        },
        quizName: {
            type: String,
            required: true
        },
        attemptCount: {
            type: Number,
            default: 1
        },
        bestScore: {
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
        totalQuestions: {
            type: Number,
            default: 0
        },
        correctAnswers: {
            type: Number,
            default: 0
        },
        timeTaken: {
            type: Number,
            default: 0
        },
        lastAttempted: Date,
        allAttempts: [
            {
                score: Number,
                accuracy: Number,
                timestamp: Date,
                timeTaken: Number
            }
        ]
    },
    { timestamps: true }
);

module.exports = mongoose.model('Analytics', analyticsSchema);
