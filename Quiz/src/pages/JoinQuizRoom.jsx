import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import toast from 'react-hot-toast';
import './JoinQuizRoom.css';

export default function JoinQuizRoom() {
    const [roomId, setRoomId] = useState('');
    const [loading, setLoading] = useState(false);
    const [roomDetails, setRoomDetails] = useState(null);
    const navigate = useNavigate();
    const token = localStorage.getItem('token');

    const handleSearchRoom = async () => {
        if (!roomId.trim()) {
            toast.error('Please enter a room ID');
            return;
        }

        setLoading(true);
        try {
            const response = await axios.get(
                `http://localhost:5000/api/quiz-rooms/${roomId}`
            );
            setRoomDetails(response.data.room);
            toast.success('Room found!');
        } catch (error) {
            toast.error('Room not found or does not exist');
            setRoomDetails(null);
        } finally {
            setLoading(false);
        }
    };

    const handleJoinRoom = async () => {
        if (!token) {
            toast.error('Please log in to join');
            navigate('/login');
            return;
        }

        try {
            navigate(`/quiz-room/${roomId}`);
        } catch (error) {
            toast.error('Failed to join room');
        }
    };

    return (
        <div className="join-room-container">
            <div className="join-room-card">
                <div className="card-header">
                    <h1>👥 Join Quiz Room</h1>
                    <p>Enter the room ID to join a live quiz session</p>
                </div>

                <div className="search-section">
                    <div className="search-box">
                        <input
                            type="text"
                            placeholder="Enter room ID..."
                            value={roomId}
                            onChange={(e) => setRoomId(e.target.value)}
                            className="room-input"
                            onKeyPress={(e) => e.key === 'Enter' && handleSearchRoom()}
                        />
                        <button
                            onClick={handleSearchRoom}
                            disabled={loading}
                            className="search-btn"
                        >
                            {loading ? 'Searching...' : 'Search'}
                        </button>
                    </div>
                </div>

                {roomDetails && (
                    <div className="room-details-card">
                        <div className="room-status">
                            <span
                                className={`status-badge ${roomDetails.status?.toLowerCase()}`}
                            >
                                {roomDetails.status?.toUpperCase() || 'WAITING'}
                            </span>
                        </div>

                        <div className="room-info">
                            <h3>{roomDetails.quizName}</h3>

                            <div className="info-grid">
                                <div className="info-item">
                                    <span>Room ID</span>
                                    <strong>{roomId}</strong>
                                </div>

                                <div className="info-item">
                                    <span>Participants</span>
                                    <strong>
                                        {roomDetails.participants?.length || 0}/
                                        {roomDetails.maxParticipants}
                                    </strong>
                                </div>

                                <div className="info-item">
                                    <span>Time per Question</span>
                                    <strong>{roomDetails.timePerQuestion}s</strong>
                                </div>

                                <div className="info-item">
                                    <span>Created By</span>
                                    <strong>{roomDetails.createdBy}</strong>
                                </div>
                            </div>

                            <div className="participants-list">
                                <h4>Current Participants ({roomDetails.participants?.length || 0})</h4>
                                <ul>
                                    {roomDetails.participants?.map((participant, idx) => (
                                        <li key={idx}>
                                            <span className="participant-bullet">●</span>
                                            {participant}
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <button
                                onClick={handleJoinRoom}
                                disabled={
                                    roomDetails.status === 'completed' ||
                                    (roomDetails.participants?.length || 0) >=
                                    roomDetails.maxParticipants
                                }
                                className="join-btn"
                            >
                                {roomDetails.status === 'completed'
                                    ? '✓ Quiz Completed'
                                    : (roomDetails.participants?.length || 0) >=
                                        roomDetails.maxParticipants
                                        ? '🚫 Room Full'
                                        : '🎮 Join Now'}
                            </button>
                        </div>
                    </div>
                )}

                <div className="tips-section">
                    <h4>💡 Tips</h4>
                    <ul>
                        <li>Ask the quiz host for the room ID</li>
                        <li>Make sure you're logged in before joining</li>
                        <li>The quiz will start when the host clicks "Start"</li>
                        <li>You'll be able to see live leaderboard during the quiz</li>
                    </ul>
                </div>
            </div>
        </div>
    );
}
