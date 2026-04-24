import { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './UserProfileEnhanced.css';

export default function UserProfileEnhanced() {
    const [userProfile, setUserProfile] = useState(null);
    const [leaderboardPos, setLeaderboardPos] = useState(null);
    const [analytics, setAnalytics] = useState(null);
    const [loading, setLoading] = useState(true);
    const token = localStorage.getItem('token');
    const userEmail = localStorage.getItem('userEmail');
    const navigate = useNavigate();

    useEffect(() => {
        if (token && userEmail) {
            fetchUserData();
        }
    }, [token, userEmail]);

    const fetchUserData = async () => {
        setLoading(true);
        try {
            const [profileRes, leaderboardRes, analyticsRes] = await Promise.all([
                axios.get(`http://localhost:5000/api/user/${userEmail}`, {
                    headers: { Authorization: `Bearer ${token}` }
                }),
                axios.get(`http://localhost:5000/api/leaderboard/user/${userEmail}`, {
                    headers: { Authorization: `Bearer ${token}` }
                }),
                axios.get(`http://localhost:5000/api/analytics/user/${userEmail}`, {
                    headers: { Authorization: `Bearer ${token}` }
                })
            ]);

            setUserProfile(profileRes.data.user);
            setLeaderboardPos(leaderboardRes.data.leaderboard);
            setAnalytics(analyticsRes.data.analytics);
        } catch (error) {
            console.error('Error fetching user data:', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return <div className="profile-loading">Loading profile...</div>;
    }

    if (!userProfile) {
        return <div className="profile-error">Failed to load profile</div>;
    }

    return (
        <div className="profile-container">
            <div className="profile-header">
                <div className="profile-banner" />
                <div className="profile-info">
                    <div className="profile-avatar">
                        {userProfile.name?.charAt(0).toUpperCase()}
                    </div>
                    <div className="profile-details">
                        <h1>{userProfile.name}</h1>
                        <p className="email">{userProfile.email}</p>
                        <p className="joined">
                            Joined {new Date(userProfile.joinedDate).toLocaleDateString()}
                        </p>
                    </div>
                </div>
            </div>

            <div className="profile-content">
                <div className="stats-section">
                    <h2>Statistics</h2>
                    <div className="stats-grid">
                        <div className="stat-card">
                            <span className="stat-label">Global Rank</span>
                            <span className="stat-value">#{leaderboardPos?.rank || '—'}</span>
                            <span className="stat-subtext">
                                {leaderboardPos?.totalScore || 0} total points
                            </span>
                        </div>

                        <div className="stat-card">
                            <span className="stat-label">Quizzes Attempted</span>
                            <span className="stat-value">
                                {analytics?.quizzesAttempted || 0}
                            </span>
                            <span className="stat-subtext">Total attempts</span>
                        </div>

                        <div className="stat-card">
                            <span className="stat-label">Average Score</span>
                            <span className="stat-value">
                                {analytics?.averageScore?.toFixed(2) || 0}
                            </span>
                            <span className="stat-subtext">Per quiz</span>
                        </div>

                        <div className="stat-card">
                            <span className="stat-label">Overall Accuracy</span>
                            <span className="stat-value">
                                {analytics?.accuracy?.toFixed(2) || 0}%
                            </span>
                            <span className="stat-subtext">
                                {analytics?.correctAnswers || 0} out of{' '}
                                {analytics?.totalQuestions || 0}
                            </span>
                        </div>

                        <div className="stat-card">
                            <span className="stat-label">ELO Rating</span>
                            <span className="stat-value">
                                {leaderboardPos?.eloRating || 1000}
                            </span>
                            <span className="stat-subtext">
                                {leaderboardPos?.eloRating >= 1200
                                    ? '🌟 Excellent'
                                    : leaderboardPos?.eloRating >= 1100
                                        ? '⭐ Good'
                                        : '📈 Growing'}
                            </span>
                        </div>

                        <div className="stat-card">
                            <span className="stat-label">Weekly Score</span>
                            <span className="stat-value">
                                {leaderboardPos?.weeklyScore || 0}
                            </span>
                            <span className="stat-subtext">This week</span>
                        </div>
                    </div>
                </div>

                <div className="achievements-section">
                    <h2>Achievements</h2>
                    <div className="achievements-grid">
                        {leaderboardPos?.achievements && leaderboardPos.achievements.length > 0 ? (
                            leaderboardPos.achievements.map((achievement) => (
                                <div key={achievement} className="achievement-badge">
                                    {achievement}
                                </div>
                            ))
                        ) : (
                            <p className="no-achievements">
                                Keep practicing to unlock achievements!
                            </p>
                        )}
                    </div>
                </div>

                <div className="actions-section">
                    <h2>Quick Actions</h2>
                    <div className="actions-grid">
                        <button
                            onClick={() => navigate('/search')}
                            className="action-button primary"
                        >
                            📚 Browse Quizzes
                        </button>
                        <button
                            onClick={() => navigate('/create-room')}
                            className="action-button secondary"
                        >
                            🎮 Create Quiz Room
                        </button>
                        <button
                            onClick={() => navigate('/leaderboard')}
                            className="action-button secondary"
                        >
                            🏆 View Leaderboard
                        </button>
                        <button
                            onClick={() => navigate('/analytics')}
                            className="action-button secondary"
                        >
                            📊 View Analytics
                        </button>
                    </div>
                </div>

                {analytics?.quizzes && analytics.quizzes.length > 0 && (
                    <div className="recent-quizzes">
                        <h2>Recent Quizzes</h2>
                        <div className="quizzes-list">
                            {analytics.quizzes.slice(0, 5).map((quiz) => (
                                <div key={quiz.quizName} className="quiz-item">
                                    <div className="quiz-header">
                                        <h4>{quiz.quizName}</h4>
                                        <span className="attempts">
                                            Attempts: {quiz.attemptCount}
                                        </span>
                                    </div>
                                    <div className="quiz-stats">
                                        <div className="stat">
                                            <span>Best Score</span>
                                            <strong>{quiz.bestScore}</strong>
                                        </div>
                                        <div className="stat">
                                            <span>Avg Score</span>
                                            <strong>{quiz.averageScore?.toFixed(2)}</strong>
                                        </div>
                                        <div className="stat">
                                            <span>Accuracy</span>
                                            <strong>{quiz.accuracy?.toFixed(2)}%</strong>
                                        </div>
                                        <div className="stat">
                                            <span>Last Attempt</span>
                                            <strong>
                                                {new Date(quiz.lastAttempted).toLocaleDateString()}
                                            </strong>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
