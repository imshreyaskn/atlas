import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import BodyDiagram from '../components/BodyDiagram';

const API_URL = 'http://localhost:3000/api';

export default function Home() {
    const { user, token, logout } = useAuth();
    const [stats, setStats] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        if (token) {
            fetch(`${API_URL}/workouts/stats`, {
                headers: { Authorization: `Bearer ${token}` }
            })
                .then(res => res.json())
                .then(setStats)
                .catch(console.error);
        }
    }, [token]);

    if (!user) {
        return (
            <div className="page">
                <nav className="nav">
                    <div className="nav-logo">ATLAS</div>
                    <div className="nav-links">
                        <Link to="/login" className="btn btn-secondary">Sign In</Link>
                        <Link to="/signup" className="btn btn-primary">Get Started</Link>
                    </div>
                </nav>
                <div className="home-hero">
                    <h1 className="home-title">ATLAS</h1>
                    <p className="home-subtitle">
                        Track your workouts. Visualize your progress. Build your strength.
                    </p>
                    <Link to="/signup">
                        <button className="btn btn-primary">Start Tracking</button>
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="page">
            <nav className="nav">
                <div className="nav-logo">ATLAS</div>
                <div className="nav-links">
                    <Link to="/">Home</Link>
                    <Link to="/tracker">Tracker</Link>
                    <button onClick={logout} className="nav-link-btn">Logout</button>
                </div>
            </nav>

            <div className="container">
                <div style={{ textAlign: 'center', padding: '40px 0' }}>
                    <h1 style={{ fontSize: 32, fontWeight: 600, marginBottom: 8 }}>
                        Welcome, {user.name}
                    </h1>
                    <p style={{ color: 'rgba(255,255,255,0.5)' }}>
                        Your training activity from the last 30 days
                    </p>
                </div>

                <div className="body-container">
                    <BodyDiagram stats={stats} />
                </div>

                <div className="muscle-legend">
                    {['Chest', 'Back', 'Shoulders', 'Arms', 'Legs', 'Core'].map(muscle => (
                        <div key={muscle} className="legend-item">
                            <div
                                className="legend-dot"
                                style={{
                                    background: stats.find(s => s.category === muscle)
                                        ? 'rgba(255,255,255,0.8)'
                                        : 'rgba(255,255,255,0.2)'
                                }}
                            />
                            {muscle}
                        </div>
                    ))}
                </div>

                <div className="stats-grid">
                    {stats.map(stat => (
                        <div key={stat.category} className="stat-card">
                            <div className="stat-value">{stat.total_sets}</div>
                            <div className="stat-label">{stat.category} sets</div>
                        </div>
                    ))}
                </div>

                <div style={{ textAlign: 'center', marginTop: 48 }}>
                    <Link to="/tracker">
                        <button className="btn btn-primary">Log Workout</button>
                    </Link>
                </div>
            </div>
        </div>
    );
}
