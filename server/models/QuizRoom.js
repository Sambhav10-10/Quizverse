const mongoose = require('mongoose');

const quizRoomSchema = new mongoose.Schema(
    {
        roomId: {
            type: String,
            required: true,
            unique: true
        },
        quizName: {
            type: String,
            required: true
        },
        createdBy: {
            type: String,
            required: true
        },
        maxParticipants: {
            type: Number,
            default: 100
        },
        participants: [
            {
                email: String,
                name: String,
                score: {
                    type: Number,
                    default: 0
                },
                joinedAt: Date,
                completedAt: Date,
                answers: [
                    {
                        questionIndex: Number,
                        selectedAnswer: String,
                        isCorrect: Boolean
                    }
                ]
            }
        ],
        status: {
            type: String,
            enum: ['waiting', 'active', 'completed'],
            default: 'waiting'
        },
        currentQuestionIndex: {
            type: Number,
            default: 0
        },
        timePerQuestion: {
            type: Number,
            default: 30
        },
        startedAt: Date,
        endedAt: Date,
        totalQuestions: {
            type: Number,
            default: 0
        }
    },
    { timestamps: true }
);

module.exports = mongoose.model('QuizRoom', quizRoomSchema);
