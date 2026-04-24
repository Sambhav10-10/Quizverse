import { useState, useEffect } from 'react';
import axios from 'axios';
import {
    LineChart,
    Line,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell
} from 'recharts';
import './Analytics.css';

export default function Analytics() {
    const [userAnalytics, setUserAnalytics] = useState(null);
    const [quizAnalytics, setQuizAnalytics] = useState([]);
    const [loading, setLoading] = useState(false);
    const token = localStorage.getItem('token');
    const userEmail = localStorage.getItem('userEmail');

    useEffect(() => {
        fetchAnalytics();
    }, []);

    const fetchAnalytics = async () => {
        setLoading(true);
        try {
            if (token && userEmail) {
                console.log('Fetching analytics for:', userEmail);
                const userResponse = await axios.get(
                    `http://localhost:5000/api/analytics/user/${userEmail}`,
                    {
                        headers: { Authorization: `Bearer ${token}` }
                    }
                );
                console.log('Analytics response:', userResponse.data);
                setUserAnalytics(userResponse.data.analytics || userResponse.data);

                // Get analytics for each quiz
                if (userResponse.data.analytics?.quizzes) {
                    const quizzes = userResponse.data.analytics.quizzes.slice(0, 5);
                    const analyticsPromises = quizzes.map((quiz) =>
                        axios.get(`http://localhost:5000/api/analytics/quiz/${quiz.quizName}`)
                    );
                    const results = await Promise.all(analyticsPromises);
                    setQuizAnalytics(results.map((r) => r.data.analytics));
                }
            } else {
                console.warn('Missing token or userEmail:', { token: token ? 'yes' : 'no', userEmail });
            }
        } catch (error) {
            console.error('Analytics error:', error.response?.data || error.message);
        } finally {
            setLoading(false);
        }
    };

    const performanceData = userAnalytics?.quizzes?.map((q) => ({
        name: q.quizName,
        score: q.bestScore,
        accuracy: q.accuracy
    })) || [];

    const accuracyData = [
        { name: 'Correct', value: userAnalytics?.correctAnswers || 0 },
        { name: 'Incorrect', value: (userAnalytics?.totalQuestions || 0) - (userAnalytics?.correctAnswers || 0) }
    ];

    const COLORS = ['#667eea', '#ff6b6b'];

    return (
        <div className="analytics-container">
            <div className="analytics-header">
                <h1>📊 Analytics Dashboard</h1>
            </div>

            {loading ? (
                <div className="loading">Loading...</div>
            ) : !userAnalytics ? (
                <div className="no-data-message">
                    <p>No analytics data available yet.</p>
                    <p>Complete some quizzes to see your performance statistics here.</p>
                </div>
            ) : (
                <>
                    <div className="stats-grid">
                        <div className="stat-card">
                            <h3>Total Quizzes Attempted</h3>
                            <p className="stat-value">
                                {userAnalytics?.quizzesAttempted || userAnalytics?.totalQuizzesAttempted || 0}
                            </p>
                        </div>
                        <div className="stat-card">
                            <h3>Average Score</h3>
                            <p className="stat-value">
                                {(userAnalytics?.averageScore || userAnalytics?.overallAverageScore)?.toFixed?.(2) || 0}
                            </p>
                        </div>
                        <div className="stat-card">
                            <h3>Overall Accuracy</h3>
                            <p className="stat-value">
                                {(userAnalytics?.accuracy || userAnalytics?.totalAccuracy)?.toFixed?.(2) || 0}%
                            </p>
                        </div>
                        <div className="stat-card">
                            <h3>Best Score</h3>
                            <p className="stat-value">
                                {userAnalytics?.bestScore || 0}
                            </p>
                        </div>
                    </div>

                    {(performanceData?.length > 0 || userAnalytics?.quizzes?.length > 0) && (
                        <div className="charts-grid">
                            <div className="chart-container">
                                <h3>Quiz Performance</h3>
                                <ResponsiveContainer width="100%" height={300}>
                                    <BarChart data={performanceData}>
                                        <CartesianGrid strokeDasharray="3 3" />
                                        <XAxis dataKey="name" angle={-45} textAnchor="end" height={80} />
                                        <YAxis />
                                        <Tooltip />
                                        <Bar dataKey="score" fill="#667eea" name="Best Score" />
                                        <Bar dataKey="accuracy" fill="#764ba2" name="Accuracy" />
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>

                            <div className="chart-container">
                                <h3>Accuracy Distribution</h3>
                                <ResponsiveContainer width="100%" height={300}>
                                    <PieChart>
                                        <Pie
                                            data={accuracyData}
                                            cx="50%"
                                            cy="50%"
                                            labelLine={false}
                                            label={(entry) => `${entry.name}: ${entry.value}`}
                                            outerRadius={80}
                                            fill="#8884d8"
                                            dataKey="value"
                                        >
                                            {accuracyData.map((entry, index) => (
                                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                            ))}
                                        </Pie>
                                        <Tooltip />
                                    </PieChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                    )}

                    <div className="quiz-breakdown">
                        <h3>Quiz Breakdown</h3>
                        <div className="quiz-list">
                            {userAnalytics?.quizzes?.map((quiz) => (
                                <div key={quiz.quizName} className="quiz-item">
                                    <div className="quiz-info">
                                        <h4>{quiz.quizName}</h4>
                                        <p>Attempts: {quiz.attemptCount}</p>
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
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </>
            )}
        </div>
    );
}
