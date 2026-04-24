import { useNavigate, useLocation } from 'react-router-dom';
import './FeatureHeader.css';

export default function FeatureHeader() {
    const navigate = useNavigate();
    const location = useLocation();
    const token = localStorage.getItem('token');

    // Hide header on login/register pages
    if (location.pathname === '/login' || location.pathname === '/register' || location.pathname === '/') {
        return null;
    }

    const features = [
        { label: '🏆 Leaderboard', path: '/leaderboard' },
        { label: '🔍 Search', path: '/search' },
        { label: '👥 Join Room', path: '/join-room' },
    ];

    const protectedFeatures = token ? [
        { label: '📊 Analytics', path: '/analytics' },
        { label: '🎮 Create Room', path: '/create-room' },
    ] : [];

    const allFeatures = [...features, ...protectedFeatures];

    return (
        <div className="feature-header">
            <div className="feature-header-content">
                <div className="feature-header-title">✨ Features:</div>
                <div className="feature-links">
                    {allFeatures.map((f) => (
                        <button
                            key={f.path}
                            onClick={() => navigate(f.path)}
                            className="feature-link"
                        >
                            {f.label}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
}
