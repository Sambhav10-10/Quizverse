const QuizRoom = require('../models/QuizRoom');
const Leaderboard = require('../models/Leaderboard');
const Analytics = require('../models/Analytics');
const User = require('../models/user.model');

const setupSocketIO = (io) => {
    io.on('connection', (socket) => {
        console.log(`User connected: ${socket.id}`);

        socket.on('join-quiz-room', async (data) => {
            try {
                const { roomId, email, name, quizData } = data;
                socket.join(roomId);

                let room = await QuizRoom.findOne({ roomId });

                if (!room) {
                    room = new QuizRoom({
                        roomId,
                        quizName: quizData.name,
                        createdBy: email,
                        totalQuestions: quizData.questions.length,
                        participants: [
                            {
                                email,
                                name,
                                joinedAt: new Date()
                            }
                        ]
                    });
                } else {
                    room.participants.push({
                        email,
                        name,
                        joinedAt: new Date()
                    });
                }

                await room.save();

                io.to(roomId).emit('room-updated', {
                    participants: room.participants,
                    status: room.status,
                    totalParticipants: room.participants.length
                });

                socket.emit('join-success', { roomId, quizData });
            } catch (error) {
                console.error('Join quiz room error:', error);
                socket.emit('error', { message: 'Failed to join quiz room' });
            }
        });

        socket.on('start-quiz', async (data) => {
            try {
                const { roomId } = data;
                const room = await QuizRoom.findOne({ roomId });

                if (room) {
                    room.status = 'active';
                    room.startedAt = new Date();
                    room.currentQuestionIndex = 0;
                    await room.save();

                    io.to(roomId).emit('quiz-started', {
                        startedAt: room.startedAt,
                        totalQuestions: room.totalQuestions,
                        timePerQuestion: room.timePerQuestion
                    });
                }
            } catch (error) {
                console.error('Start quiz error:', error);
            }
        });

        socket.on('submit-answer', async (data) => {
            try {
                const { roomId, email, questionIndex, selectedAnswer, isCorrect } = data;
                const room = await QuizRoom.findOne({ roomId });

                if (room) {
                    const participant = room.participants.find(p => p.email === email);

                    if (participant) {
                        participant.answers.push({
                            questionIndex,
                            selectedAnswer,
                            isCorrect
                        });

                        if (isCorrect) {
                            participant.score += 10;
                        }

                        await room.save();

                        io.to(roomId).emit('leaderboard-update', {
                            participants: room.participants.map(p => ({
                                name: p.name,
                                score: p.score,
                                email: p.email
                            }))
                        });
                    }
                }
            } catch (error) {
                console.error('Submit answer error:', error);
            }
        });

        socket.on('move-to-next-question', async (data) => {
            try {
                const { roomId } = data;
                const room = await QuizRoom.findOne({ roomId });

                if (room && room.currentQuestionIndex < room.totalQuestions - 1) {
                    room.currentQuestionIndex += 1;
                    await room.save();

                    io.to(roomId).emit('question-updated', {
                        currentQuestionIndex: room.currentQuestionIndex,
                        totalQuestions: room.totalQuestions
                    });
                }
            } catch (error) {
                console.error('Move to next question error:', error);
            }
        });

        socket.on('end-quiz', async (data) => {
            try {
                const { roomId, email } = data;
                const room = await QuizRoom.findOne({ roomId });

                if (room) {
                    const participant = room.participants.find(p => p.email === email);

                    if (participant) {
                        participant.completedAt = new Date();
                    }

                    const allCompleted = room.participants.every(p => p.completedAt);

                    if (allCompleted) {
                        room.status = 'completed';
                        room.endedAt = new Date();

                        room.participants.sort((a, b) => b.score - a.score);

                        for (let i = 0; i < room.participants.length; i++) {
                            const p = room.participants[i];
                            const user = await User.findOne({ email: p.email });

                            if (user) {
                                let leaderboard = await Leaderboard.findOne({ email: p.email });

                                if (!leaderboard) {
                                    leaderboard = new Leaderboard({
                                        email: p.email,
                                        name: p.name,
                                        totalScore: p.score,
                                        quizzesAttempted: 1,
                                        rank: i + 1
                                    });
                                } else {
                                    leaderboard.totalScore += p.score;
                                    leaderboard.quizzesAttempted += 1;
                                    leaderboard.rank = i + 1;
                                }

                                leaderboard.averageScore = leaderboard.totalScore / leaderboard.quizzesAttempted;
                                leaderboard.accuracy = (p.answers.filter(a => a.isCorrect).length / p.answers.length) * 100;

                                await leaderboard.save();

                                let analytics = await Analytics.findOne({
                                    email: p.email,
                                    quizName: room.quizName
                                });

                                if (!analytics) {
                                    analytics = new Analytics({
                                        email: p.email,
                                        quizName: room.quizName,
                                        bestScore: p.score,
                                        correctAnswers: p.answers.filter(a => a.isCorrect).length,
                                        totalQuestions: p.answers.length
                                    });
                                } else {
                                    analytics.attemptCount += 1;
                                    if (p.score > analytics.bestScore) {
                                        analytics.bestScore = p.score;
                                    }
                                    analytics.correctAnswers = p.answers.filter(a => a.isCorrect).length;
                                }

                                analytics.accuracy = (analytics.correctAnswers / analytics.totalQuestions) * 100;
                                analytics.allAttempts.push({
                                    score: p.score,
                                    accuracy: analytics.accuracy,
                                    timestamp: new Date()
                                });

                                await analytics.save();
                            }
                        }

                        await room.save();
                    }

                    io.to(roomId).emit('quiz-ended', {
                        results: room.participants.map((p, index) => ({
                            name: p.name,
                            score: p.score,
                            rank: index + 1,
                            accuracy: ((p.answers.filter(a => a.isCorrect).length / p.answers.length) * 100).toFixed(2)
                        }))
                    });
                }
            } catch (error) {
                console.error('End quiz error:', error);
            }
        });

        socket.on('disconnect', async () => {
            console.log(`User disconnected: ${socket.id}`);
        });
    });
};

module.exports = { setupSocketIO };
