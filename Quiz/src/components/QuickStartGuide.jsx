import { useNavigate } from 'react-router-dom';
import './QuickStartGuide.css';

export default function QuickStartGuide() {
    const navigate = useNavigate();

    const guides = [
        {
            number: 1,
            title: 'Browse Quizzes',
            description: 'Search and filter quizzes by difficulty, category, and topic',
            button: 'Go to Search',
            action: () => navigate('/search'),
            icon: '🔍'
        },
        {
            number: 2,
            title: 'Create a Quiz Room',
            description: 'Host a live multiplayer quiz and invite friends to join in real-time',
            button: 'Create Room',
            action: () => navigate('/create-room'),
            icon: '🎮',
            requireAuth: true
        },
        {
            number: 3,
            title: 'Join a Quiz Room',
            description: 'Enter a room ID to join an ongoing quiz session with other players',
            button: 'Join Room',
            action: () => navigate('/join-room'),
            icon: '👥'
        },
        {
            number: 4,
            title: 'View Leaderboard',
            description: 'Check global and weekly rankings with ELO ratings',
            button: 'View Rankings',
            action: () => navigate('/leaderboard'),
            icon: '🏆'
        },
        {
            number: 5,
            title: 'Check Analytics',
            description: 'Track your performance, accuracy, and quiz statistics',
            button: 'View Analytics',
            action: () => navigate('/analytics'),
            icon: '📊',
            requireAuth: true
        },
        {
            number: 6,
            title: 'Your Dashboard',
            description: 'View profile, achievements, and recent quiz attempts',
            button: 'Go to Dashboard',
            action: () => navigate('/dashboard'),
            icon: '⚡',
            requireAuth: true
        }
    ];

    const handleClick = (guide) => {
        const token = localStorage.getItem('token');
        if (guide.requireAuth && !token) {
            alert('Please login first to access this feature');
            navigate('/login');
            return;
        }
        guide.action();
    };

    return (
        <div className="quickstart-wrapper">
            <div className="quickstart-container">
                <h2 className="quickstart-title">🚀 Quick Start Guide</h2>
                <p className="quickstart-subtitle">Get started with QuizVerse in 6 steps</p>

                <div className="guides-timeline">
                    {guides.map((guide) => (
                        <div key={guide.number} className="guide-step">
                            <div className="step-number">{guide.number}</div>
                            <div className="step-icon">{guide.icon}</div>
                            <div className="step-content">
                                <h3>{guide.title}</h3>
                                <p>{guide.description}</p>
                                <button
                                    onClick={() => handleClick(guide)}
                                    className="step-button"
                                >
                                    {guide.button} →
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="quickstart-tips">
                    <h3>💡 Pro Tips</h3>
                    <ul>
                        <li>Join quiz rooms to compete in real-time with other players</li>
                        <li>Check your analytics dashboard to track improvement over time</li>
                        <li>Use search to find quizzes by difficulty level and category</li>
                        <li>View the leaderboard to see how you rank globally</li>
                        <li>Email verification allows secure password reset</li>
                    </ul>
                </div>
            </div>
        </div>
    );
}
