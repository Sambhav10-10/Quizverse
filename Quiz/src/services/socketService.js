import io from 'socket.io-client';

class QuizSocketService {
    constructor() {
        this.socket = null;
        this.roomId = null;
    }

    connect() {
        this.socket = io('http://localhost:5000', {
            reconnection: true,
            reconnectionDelay: 1000,
            reconnectionDelayMax: 5000,
            reconnectionAttempts: 5
        });

        this.socket.on('connect', () => {
            console.log('Connected to quiz server');
        });

        this.socket.on('disconnect', () => {
            console.log('Disconnected from quiz server');
        });

        this.socket.on('error', (error) => {
            console.error('Socket error:', error);
        });
    }

    disconnect() {
        if (this.socket) {
            this.socket.disconnect();
        }
    }

    joinQuizRoom(roomId, email, name, quizData) {
        this.roomId = roomId;
        this.socket.emit('join-quiz-room', {
            roomId,
            email,
            name,
            quizData
        });
    }

    onJoinSuccess(callback) {
        this.socket.on('join-success', callback);
    }

    onRoomUpdated(callback) {
        this.socket.on('room-updated', callback);
    }

    startQuiz() {
        this.socket.emit('start-quiz', { roomId: this.roomId });
    }

    onQuizStarted(callback) {
        this.socket.on('quiz-started', callback);
    }

    submitAnswer(email, questionIndex, selectedAnswer, isCorrect) {
        this.socket.emit('submit-answer', {
            roomId: this.roomId,
            email,
            questionIndex,
            selectedAnswer,
            isCorrect
        });
    }

    onLeaderboardUpdate(callback) {
        this.socket.on('leaderboard-update', callback);
    }

    moveToNextQuestion() {
        this.socket.emit('move-to-next-question', { roomId: this.roomId });
    }

    onQuestionUpdated(callback) {
        this.socket.on('question-updated', callback);
    }

    endQuiz(email) {
        this.socket.emit('end-quiz', {
            roomId: this.roomId,
            email
        });
    }

    onQuizEnded(callback) {
        this.socket.on('quiz-ended', callback);
    }

    onError(callback) {
        this.socket.on('error', callback);
    }

    removeAllListeners() {
        if (this.socket) {
            this.socket.removeAllListeners();
        }
    }
}

export default new QuizSocketService();
