import { useState, useEffect } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';
import './QuizResults.css';

export default function QuizResults() {
    const { roomId } = useParams();
    const navigate = useNavigate();
    const location = useLocation();
    const [results, setResults] = useState(null);
    const [loading, setLoading] = useState(false);
    const userEmail = localStorage.getItem('userEmail');

    useEffect(() => {
        if (location.state?.results) {
            setResults(location.state.results);
        } else {
            fetchResults();
        }
    }, [roomId, location]);

    const fetchResults = async () => {
        setLoading(true);
        try {
            const response = await axios.get(
                `http://localhost:5000/api/quiz-rooms/${roomId}/results`,
                {
                    headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
                }
            );
            setResults(response.data.results);
        } catch (error) {
            console.error('Error fetching results:', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return <div className="results-loading">Loading results...</div>;
    }

    if (!results) {
        return <div className="results-loading">No results available</div>;
    }

    const userResult = results.find((r) => r.email === userEmail);
    const sortedResults = [...results].sort((a, b) => b.score - a.score);

    const accuracy = userResult
        ? ((userResult.correctAnswers / userResult.totalQuestions) * 100).toFixed(2)
        : 0;

    return (
        <div className="quiz-results-container">
            <div className="results-header">
                <h1>🎉 Quiz Completed!</h1>
            </div>

            {userResult && (
                <div className="user-results-card">
                    <div className="result-icon">
                        {accuracy >= 70 ? '✓' : accuracy >= 50 ? '◐' : '✗'}
                    </div>

                    <div className="result-details">
                        <h2>{userResult.name}</h2>

                        <div className="score-display">
                            <div className="score-item">
                                <span>Score</span>
                                <strong>{userResult.score}</strong>
                            </div>

                            <div className="score-item">
                                <span>Accuracy</span>
                                <strong>{accuracy}%</strong>
                            </div>

                            <div className="score-item">
                                <span>Correct</span>
                                <strong>
                                    {userResult.correctAnswers}/{userResult.totalQuestions}
                                </strong>
                            </div>

                            <div className="score-item">
                                <span>Time Taken</span>
                                <strong>{userResult.timeTaken} sec</strong>
                            </div>
                        </div>

                        <div className="performance-bar">
                            <div
                                className={`bar-fill ${accuracy >= 70 ? 'excellent' : accuracy >= 50 ? 'good' : 'poor'
                                    }`}
                                style={{ width: `${accuracy}%` }}
                            />
                        </div>

                        {accuracy >= 70 && <p className="result-message excellent">🌟 Excellent performance!</p>}
                        {accuracy >= 50 && accuracy < 70 && <p className="result-message good">👍 Good job!</p>}
                        {accuracy < 50 && <p className="result-message poor">📚 Keep practicing!</p>}
                    </div>
                </div>
            )}

            <div className="leaderboard-section">
                <h3>Final Rankings</h3>
                <div className="final-leaderboard">
                    <div className="leaderboard-header">
                        <div className="col-rank">Rank</div>
                        <div className="col-name">Name</div>
                        <div className="col-score">Score</div>
                        <div className="col-accuracy">Accuracy</div>
                    </div>

                    {sortedResults.map((result, index) => (
                        <div
                            key={result.email}
                            className={`leaderboard-row ${result.email === userEmail ? 'current-user' : ''
                                }`}
                        >
                            <div className="col-rank">
                                <span className="rank-badge">
                                    {index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : `#${index + 1}`}
                                </span>
                            </div>
                            <div className="col-name">{result.name}</div>
                            <div className="col-score">{result.score}</div>
                            <div className="col-accuracy">
                                {(
                                    (result.correctAnswers / result.totalQuestions) *
                                    100
                                ).toFixed(2)}
                                %
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="answer-review">
                <h3>Your Answers</h3>
                <div className="answers-list">
                    {userResult?.answers?.map((answer, index) => (
                        <div
                            key={index}
                            className={`answer-item ${answer.isCorrect ? 'correct' : 'incorrect'}`}
                        >
                            <div className="answer-number">Q{index + 1}</div>
                            <div className="answer-content">
                                <p className="answer-question">{answer.question}</p>
                                <p className="answer-selected">
                                    Your answer: <strong>{answer.selectedAnswer}</strong>
                                </p>
                                {!answer.isCorrect && (
                                    <p className="answer-correct">
                                        Correct answer: <strong>{answer.correctAnswer}</strong>
                                    </p>
                                )}
                            </div>
                            <div className={`answer-status ${answer.isCorrect ? 'correct' : 'incorrect'}`}>
                                {answer.isCorrect ? '✓' : '✗'}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="actions">
                <button onClick={() => navigate('/leaderboard')} className="action-btn primary">
                    View Leaderboard
                </button>
                <button onClick={() => navigate('/search')} className="action-btn secondary">
                    Try Another Quiz
                </button>
                <button onClick={() => navigate('/dashboard')} className="action-btn secondary">
                    Dashboard
                </button>
            </div>
        </div>
    );
}
