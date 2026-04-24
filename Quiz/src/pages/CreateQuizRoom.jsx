import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import './CreateQuizRoom.css';

export default function CreateQuizRoom() {
    const [quizName, setQuizName] = useState('');
    const [maxParticipants, setMaxParticipants] = useState(5);
    const [timePerQuestion, setTimePerQuestion] = useState(30);
    const [loading, setLoading] = useState(false);
    const [roomCreated, setRoomCreated] = useState(null);
    const navigate = useNavigate();
    const token = localStorage.getItem('token');

    const quizOptions = [
        'Frontend Quiz',
        'Backend Quiz',
        'React Quiz',
        'Next.js Quiz',
        'DBMS Quiz',
        'OS Quiz',
        'Data Science Quiz',
        'Data Analytics Quiz',
        'System Design Quiz'
    ];

    const handleCreateRoom = async (e) => {
        e.preventDefault();
        if (!quizName) {
            toast.error('Please select a quiz');
            return;
        }

        if (!token) {
            toast.error('Please login first');
            return;
        }

        setLoading(true);
        try {
            console.log('Creating room with:', { quizName, maxParticipants, timePerQuestion, token: token ? 'present' : 'missing' });

            const response = await axios.post(
                'http://localhost:5000/api/quiz-rooms/create',
                {
                    quizName,
                    maxParticipants,
                    timePerQuestion
                },
                {
                    headers: { Authorization: `Bearer ${token}` }
                }
            );

            console.log('Room created response:', response.data);
            toast.success('Quiz room created!');
            setRoomCreated({
                roomId: response.data.roomId,
                quizName,
                maxParticipants,
                timePerQuestion
            });
        } catch (error) {
            console.error('Create room error:', error.response?.data || error.message);
            toast.error(error.response?.data?.message || error.message || 'Failed to create room');
        } finally {
            setLoading(false);
        }
    };

    const handleStartRoom = () => {
        navigate(`/quiz-room/${roomCreated.roomId}`);
    };

    const copyToClipboard = () => {
        navigator.clipboard.writeText(roomCreated.roomId);
        toast.success('Room ID copied to clipboard!');
    };

    if (roomCreated) {
        return (
            <div className="create-room-container">
                <div className="create-room-card room-created-modal">
                    <div className="card-header">
                        <h1>✅ Room Created Successfully!</h1>
                        <p>Share this ID with friends to join</p>
                    </div>

                    <div className="room-details">
                        <div className="room-id-section">
                            <label>Room ID</label>
                            <div className="room-id-display">
                                <input
                                    type="text"
                                    value={roomCreated.roomId}
                                    readOnly
                                    className="room-id-input"
                                />
                                <button type="button" onClick={copyToClipboard} className="copy-btn">
                                    📋 Copy ID
                                </button>
                            </div>
                        </div>

                        <div className="room-info">
                            <div className="info-item">
                                <span>Quiz:</span>
                                <strong>{roomCreated.quizName}</strong>
                            </div>
                            <div className="info-item">
                                <span>Max Players:</span>
                                <strong>{roomCreated.maxParticipants}</strong>
                            </div>
                            <div className="info-item">
                                <span>Time per Question:</span>
                                <strong>{roomCreated.timePerQuestion}s</strong>
                            </div>
                        </div>
                    </div>

                    <div className="sharing-tips">
                        <p>💡 <strong>Share:</strong> Send this ID to friends so they can join using the "Join Room" feature</p>
                        <p>🎮 <strong>Ready:</strong> Click below to start the quiz or wait for more players to join</p>
                    </div>

                    <div className="modal-actions">
                        <button type="button" onClick={handleStartRoom} className="start-btn">
                            🚀 Start Quiz
                        </button>
                        <button type="button" onClick={() => setRoomCreated(null)} className="create-another-btn">
                            ➕ Create Another Room
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="create-room-container">
            <div className="create-room-card">
                <div className="card-header">
                    <h1>🎮 Create Quiz Room</h1>
                    <p>Set up a live multiplayer quiz session</p>
                </div>

                <form onSubmit={handleCreateRoom}>
                    <div className="form-group">
                        <label>Select Quiz</label>
                        <select
                            value={quizName}
                            onChange={(e) => setQuizName(e.target.value)}
                            required
                        >
                            <option value="">Choose a quiz...</option>
                            {quizOptions.map((quiz) => (
                                <option key={quiz} value={quiz}>
                                    {quiz}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label>Max Participants</label>
                            <input
                                type="number"
                                min="2"
                                max="20"
                                value={maxParticipants}
                                onChange={(e) => setMaxParticipants(parseInt(e.target.value))}
                            />
                            <small>{maxParticipants} players max</small>
                        </div>

                        <div className="form-group">
                            <label>Time per Question (seconds)</label>
                            <input
                                type="number"
                                min="10"
                                max="120"
                                step="5"
                                value={timePerQuestion}
                                onChange={(e) => setTimePerQuestion(parseInt(e.target.value))}
                            />
                            <small>{timePerQuestion}s per question</small>
                        </div>
                    </div>

                    <div className="settings-preview">
                        <h3>Settings Preview</h3>
                        <ul>
                            <li>
                                <span>Quiz:</span>
                                <strong>{quizName || 'Not selected'}</strong>
                            </li>
                            <li>
                                <span>Max Players:</span>
                                <strong>{maxParticipants}</strong>
                            </li>
                            <li>
                                <span>Time per Q:</span>
                                <strong>{timePerQuestion}s</strong>
                            </li>
                        </ul>
                    </div>

                    <button type="submit" disabled={loading} className="create-btn">
                        {loading ? 'Creating...' : '🚀 Create Room'}
                    </button>
                </form>

                <div className="info-box">
                    <p>
                        💡 <strong>Tip:</strong> Share the room ID with others to let them join your quiz session.
                        Everyone will see live updates as players answer questions!
                    </p>
                </div>
            </div>
        </div>
    );
}
