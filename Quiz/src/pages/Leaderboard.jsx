import { useState, useEffect } from 'react';
import axios from 'axios';
import './Leaderboard.css';

export default function Leaderboard() {
    const [activeTab, setActiveTab] = useState('global');
    const [leaderboard, setLeaderboard] = useState([]);
    const [userRank, setUserRank] = useState(null);
    const [loading, setLoading] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const token = localStorage.getItem('token');
    const userEmail = localStorage.getItem('userEmail');

    useEffect(() => {
        fetchLeaderboard();
    }, [activeTab, currentPage]);

    const fetchLeaderboard = async () => {
        setLoading(true);
        try {
            if (activeTab === 'global') {
                const response = await axios.get(
                    `http://localhost:5000/api/leaderboard/global?page=${currentPage}&limit=10`
                );
                setLeaderboard(response.data.leaderboard);
                setTotalPages(response.data.pagination.total);
            } else if (activeTab === 'weekly') {
                const response = await axios.get(
                    'http://localhost:5000/api/leaderboard/weekly'
                );
                setLeaderboard(response.data.leaderboard);
            }

            if (token && userEmail) {
                const userResponse = await axios.get(
                    `http://localhost:5000/api/leaderboard/user/${userEmail}`,
                    {
                        headers: { Authorization: `Bearer ${token}` }
                    }
                );
                setUserRank(userResponse.data.leaderboard);
            }
        } catch (error) {
            console.error('Error fetching leaderboard:', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="leaderboard-container">
            <div className="leaderboard-header">
                <h1>🏆 Leaderboard</h1>
                <div className="tabs">
                    <button
                        className={`tab ${activeTab === 'global' ? 'active' : ''}`}
                        onClick={() => {
                            setActiveTab('global');
                            setCurrentPage(1);
                        }}
                    >
                        Global
                    </button>
                    <button
                        className={`tab ${activeTab === 'weekly' ? 'active' : ''}`}
                        onClick={() => setActiveTab('weekly')}
                    >
                        Weekly
                    </button>
                </div>
            </div>

            {userRank && (
                <div className="user-rank-card">
                    <h3>Your Rank</h3>
                    <div className="rank-details">
                        <div className="rank-item">
                            <span>Rank:</span>
                            <strong>#{userRank.rank}</strong>
                        </div>
                        <div className="rank-item">
                            <span>Score:</span>
                            <strong>{userRank.totalScore}</strong>
                        </div>
                        <div className="rank-item">
                            <span>Accuracy:</span>
                            <strong>{userRank.accuracy.toFixed(2)}%</strong>
                        </div>
                        <div className="rank-item">
                            <span>ELO Rating:</span>
                            <strong>{userRank.eloRating}</strong>
                        </div>
                    </div>
                </div>
            )}

            <div className="leaderboard-table">
                <div className="table-header">
                    <div className="col-rank">Rank</div>
                    <div className="col-name">Name</div>
                    <div className="col-score">Score</div>
                    <div className="col-accuracy">Accuracy</div>
                    <div className="col-elo">ELO Rating</div>
                </div>

                {loading ? (
                    <div className="loading">Loading...</div>
                ) : (
                    leaderboard.map((user, index) => (
                        <div key={user.email} className="table-row">
                            <div className="col-rank">
                                <span className="rank-badge">
                                    {activeTab === 'global'
                                        ? (currentPage - 1) * 10 + index + 1
                                        : user.weeklyRank || index + 1}
                                </span>
                            </div>
                            <div className="col-name">{user.name}</div>
                            <div className="col-score">{user.totalScore}</div>
                            <div className="col-accuracy">{user.accuracy?.toFixed(2) || 0}%</div>
                            <div className="col-elo">{user.eloRating || 1000}</div>
                        </div>
                    ))
                )}
            </div>

            {activeTab === 'global' && (
                <div className="pagination">
                    <button
                        disabled={currentPage === 1}
                        onClick={() => setCurrentPage(currentPage - 1)}
                    >
                        Previous
                    </button>
                    <span>
                        Page {currentPage} of {totalPages}
                    </span>
                    <button
                        disabled={currentPage === totalPages}
                        onClick={() => setCurrentPage(currentPage + 1)}
                    >
                        Next
                    </button>
                </div>
            )}
        </div>
    );
}
