import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import socketService from '../services/socketService';
import './QuizRoom.css';

export default function QuizRoom() {
    const { roomId } = useParams();
    const navigate = useNavigate();
    const [room, setRoom] = useState(null);
    const [error, setError] = useState(null);
    const [quizStarted, setQuizStarted] = useState(false);
    const [currentQuestion, setCurrentQuestion] = useState(null);
    const [quizQuestions, setQuizQuestions] = useState([]);
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [leaderboard, setLeaderboard] = useState([]);
    const [selectedAnswer, setSelectedAnswer] = useState(null);
    const [timeLeft, setTimeLeft] = useState(30);
    const [answered, setAnswered] = useState(false);
    const token = localStorage.getItem('token');
    const userEmail = localStorage.getItem('userEmail');
    const userName = localStorage.getItem('userName');

    useEffect(() => {
        console.log('QuizRoom mounted with roomId:', roomId);
        socketService.connect();
        fetchRoomData();
        return () => {
            socketService.disconnect();
        };
    }, [roomId]);

    useEffect(() => {
        socketService.onRoomUpdated((data) => {
            console.log('Room updated:', data);
            setRoom(data.room);

            // Auto-start quiz if room is full
            if (
                data.room.participants.length === data.room.maxParticipants &&
                data.room.status === 'waiting'
            ) {
                handleStartQuiz();
            }
        });

        socketService.onQuizStarted((data) => {
            console.log('Quiz started:', data);
            setQuizStarted(true);
            setCurrentQuestion(data.question);
            setTimeLeft(data.timePerQuestion);
        });

        socketService.onQuestionUpdated((data) => {
            console.log('Question updated:', data);
            setCurrentQuestion(data.question);
            setSelectedAnswer(null);
            setAnswered(false);
            setTimeLeft(data.timePerQuestion);
        });

        socketService.onLeaderboardUpdate((data) => {
            console.log('Leaderboard updated:', data);
            setLeaderboard(data.leaderboard);
        });

        socketService.onQuizEnded((data) => {
            console.log('Quiz ended:', data);
            setTimeout(() => {
                navigate(`/quiz-results/${roomId}`, { state: { results: data.results } });
            }, 2000);
        });
    }, [roomId, navigate]);

    useEffect(() => {
        if (quizStarted && timeLeft > 0 && !answered) {
            const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
            return () => clearTimeout(timer);
        } else if (timeLeft === 0 && !answered) {
            handleAnswerSubmit(null);
        }
    }, [timeLeft, quizStarted, answered]);

    const fetchRoomData = async () => {
        try {
            console.log('Fetching room data for:', roomId);
            const response = await axios.get(
                `http://localhost:5000/api/quiz-rooms/${roomId}`
            );
            console.log('Room data received:', response.data);
            setRoom(response.data.room);
            setError(null);

            // Fetch quiz questions based on quiz name
            if (response.data.room.quizName) {
                try {
                    console.log('Fetching quiz questions for:', response.data.room.quizName);
                    const quizResponse = await axios.get(
                        `http://localhost:5000/api/quizzes/${response.data.room.quizName}`
                    );
                    console.log('Quiz questions received:', quizResponse.data);
                    if (quizResponse.data.quiz.questions) {
                        setQuizQuestions(quizResponse.data.quiz.questions);
                    }
                } catch (quizError) {
                    console.error('Error fetching quiz questions:', quizError.response?.data || quizError.message);
                    setError('Failed to load quiz questions');
                }
            }

            if (userName && userEmail) {
                socketService.joinQuizRoom(roomId, userEmail, userName, response.data.room);
                socketService.onJoinSuccess((data) => {
                    console.log('Joined room:', data);
                });
            }
        } catch (error) {
            console.error('Error fetching room:', error.response?.data || error.message);
            setError(error.response?.data?.message || error.message || 'Failed to load room');
        }
    };

    const handleStartQuiz = () => {
        console.log('Starting quiz with', quizQuestions.length, 'questions');
        if (quizQuestions.length > 0) {
            setQuizStarted(true);
            setCurrentQuestionIndex(0);
            setCurrentQuestion(quizQuestions[0]);
            setTimeLeft(room?.timePerQuestion || 30);
            socketService.startQuiz();
        } else {
            alert('Quiz questions not loaded. Please try again.');
        }
    };

    const handleAnswerSubmit = (answer) => {
        setAnswered(true);
        setSelectedAnswer(answer);
        const isCorrect = answer === currentQuestion?.correctAnswer;

        socketService.submitAnswer(userEmail, currentQuestion?.index || 0, answer, isCorrect);

        setTimeout(() => {
            // Move to next question from loaded questions
            if (currentQuestionIndex < quizQuestions.length - 1) {
                const nextIndex = currentQuestionIndex + 1;
                setCurrentQuestionIndex(nextIndex);
                setCurrentQuestion(quizQuestions[nextIndex]);
                setSelectedAnswer(null);
                setAnswered(false);
                setTimeLeft(room?.timePerQuestion || 30);
            } else {
                // Quiz completed
                console.log('Quiz completed!');
                setQuizStarted(false);
                socketService.endQuiz(userEmail);
            }
        }, 1000);
    };

    const handleEndQuiz = () => {
        socketService.endQuiz(userEmail);
    };

    if (error) {
        return (
            <div className="quiz-room-loading">
                <div style={{ color: 'red', padding: '20px' }}>
                    <h2>Error Loading Room</h2>
                    <p>{error}</p>
                    <button onClick={() => window.location.reload()}>Retry</button>
                </div>
            </div>
        );
    }

    if (!room) {
        return <div className="quiz-room-loading">Loading room...</div>;
    }

    return (
        <div className="quiz-room-container">
            <div className="quiz-room-header">
                <h2>Quiz Room: {room.quizName}</h2>
                {quizStarted && <div className="timer">{timeLeft}s</div>}
            </div>

            <div className="quiz-room-content">
                <div className="main-area">
                    {!quizStarted ? (
                        <div className="waiting-room">
                            <h3>Waiting for Quiz to Start</h3>

                            <div className="room-id-card">
                                <label>Share this Room ID:</label>
                                <div className="room-id-display">
                                    <input type="text" value={roomId} readOnly className="room-id-input" />
                                    <button
                                        onClick={() => {
                                            navigator.clipboard.writeText(roomId);
                                            alert('Room ID copied!');
                                        }}
                                        className="copy-id-btn"
                                    >
                                        📋 Copy
                                    </button>
                                </div>
                            </div>

                            <div className="participants">
                                <h4>Participants ({room.participants?.length || 0})</h4>
                                <ul>
                                    {room.participants?.map((p) => (
                                        <li key={p}>{p}</li>
                                    ))}
                                </ul>
                            </div>
                            {room.status === 'waiting' && (
                                <button onClick={handleStartQuiz} className="start-btn">
                                    Start Quiz
                                </button>
                            )}
                        </div>
                    ) : currentQuestion ? (
                        <div className="question-area">
                            <div className="question-header">
                                <h3>Question {currentQuestionIndex + 1}</h3>
                                <div className="progress">
                                    {currentQuestionIndex + 1} / {quizQuestions.length}
                                </div>
                            </div>

                            <p className="question-text">{currentQuestion.question}</p>

                            <div className="options">
                                {currentQuestion.options?.map((option, index) => (
                                    <button
                                        key={index}
                                        className={`option ${selectedAnswer === option ? 'selected' : ''
                                            } ${answered
                                                ? option === currentQuestion.correctAnswer
                                                    ? 'correct'
                                                    : option === selectedAnswer
                                                        ? 'incorrect'
                                                        : ''
                                                : ''
                                            }`}
                                        onClick={() => !answered && handleAnswerSubmit(option)}
                                        disabled={answered}
                                    >
                                        {option}
                                    </button>
                                ))}
                            </div>

                            {answered && (
                                <div className="answer-feedback">
                                    {selectedAnswer === currentQuestion.correctAnswer ? (
                                        <p className="correct">✓ Correct!</p>
                                    ) : (
                                        <p className="incorrect">✗ Incorrect!</p>
                                    )}
                                </div>
                            )}
                        </div>
                    ) : (
                        <div className="quiz-completed">
                            <h3>Quiz Completed!</h3>
                            <button onClick={handleEndQuiz} className="end-btn">
                                View Results
                            </button>
                        </div>
                    )}
                </div>

                <div className="leaderboard-sidebar">
                    <h4>Live Leaderboard</h4>
                    <ul className="live-leaderboard">
                        {leaderboard.map((user, index) => (
                            <li key={user.email} className={user.email === userEmail ? 'current-user' : ''}>
                                <span className="position">#{index + 1}</span>
                                <span className="name">{user.name}</span>
                                <span className="score">{user.currentScore || 0}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    );
}
