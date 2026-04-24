import { useNavigate } from 'react-router-dom';
import './FeatureNav.css';

export default function FeatureNav() {
    const navigate = useNavigate();
    const token = localStorage.getItem('token');

    const features = [
        {
            icon: '🏆',
            title: 'Leaderboard',
            description: 'View global & weekly rankings',
            path: '/leaderboard',
            color: '#FFD700'
        },
        {
            icon: '📊',
            title: 'Analytics',
            description: 'Your performance metrics',
            path: '/analytics',
            color: '#667eea',
            requireAuth: true
        },
        {
            icon: '🔍',
            title: 'Search Quizzes',
            description: 'Find & filter quizzes',
            path: '/search',
            color: '#00BCD4'
        },
        {
            icon: '🎮',
            title: 'Create Quiz Room',
            description: 'Host a live multiplayer quiz',
            path: '/create-room',
            color: '#FF6B6B',
            requireAuth: true
        },
        {
            icon: '👥',
            title: 'Join Quiz Room',
            description: 'Join a live quiz session',
            path: '/join-room',
            color: '#4ECDC4'
        },
        {
            icon: '📧',
            title: 'Email Verification',
            description: 'Verify email & reset password',
            path: '/email-verification',
            color: '#95E1D3'
        },
        {
            icon: '⚡',
            title: 'Your Dashboard',
            description: 'Profile & statistics',
            path: '/dashboard',
            color: '#A8E6CF',
            requireAuth: true
        },
        {
            icon: '👤',
            title: 'User Profile',
            description: 'Manage your account',
            path: '/profile',
            color: '#FFE66D'
        }
    ];

    const handleNavigate = (path) => {
        if (path.includes('create') || path.includes('dashboard') || path.includes('analytics')) {
            if (!token) {
                alert('Please login first to access this feature');
                navigate('/login');
                return;
            }
        }
        navigate(path);
    };

    return (
        <div className="feature-nav-wrapper">
            <div className="feature-nav-container">
                <h2 className="feature-nav-title">✨ QuizVerse Features</h2>
                <p className="feature-nav-subtitle">Explore all 8 game-changing features</p>

                <div className="features-grid">
                    {features.map((feature, idx) => (
                        <button
                            key={idx}
                            onClick={() => handleNavigate(feature.path)}
                            className="feature-card"
                            style={{ borderTopColor: feature.color }}
                        >
                            <div className="feature-icon">{feature.icon}</div>
                            <h3 className="feature-title">{feature.title}</h3>
                            <p className="feature-description">{feature.description}</p>
                            <div className="feature-arrow">→</div>
                        </button>
                    ))}
                </div>

                <div className="feature-info">
                    <p>🚀 All features integrate with <strong>real-time Socket.io</strong> updates!</p>
                    <p>💾 Data synced with MongoDB Atlas backend</p>
                    <p>🔒 JWT authentication on protected routes</p>
                </div>
            </div>
        </div>
    );
}
