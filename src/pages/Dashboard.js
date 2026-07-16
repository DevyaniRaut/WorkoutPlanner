import { useAuth } from '../context/AuthContext';

const Dashboard = () => {
    const { user } = useAuth();

    const stats = [
        { icon: 'bi-speedometer2', label: 'BMI', value: user?.bmi || 'N/A', color: '#FF6B35' },
        { icon: 'bi-bullseye', label: 'Goal', value: user?.goal || 'N/A', color: '#00C2A8' },
        { icon: 'bi-droplet-fill', label: 'Water Intake', value: `${user?.waterIntake || 0} glasses`, color: '#3D9BE9' },
        { icon: 'bi-moon-stars-fill', label: 'Sleep', value: `${user?.sleepHours || 0} hrs`, color: '#A66DD4' },
    ];

    return (
        <div className="dashboard-wrapper">
            <div className="d-flex align-items-center gap-3 mb-4">
                <div className="welcome-icon">
                    <i className="bi bi-person-workout"></i>
                </div>
                <div>
                    <p className="text-uppercase mb-0 fw-bold" style={{ color: '#FF6B35', letterSpacing: '2px', fontSize: '0.85rem' }}>
                        Welcome back
                    </p>
                    <h1 className="fw-bold mb-0" style={{ fontSize: '2.2rem' }}>{user?.name}</h1>
                </div>
            </div>

            <div className="row g-3">
                {stats.map((stat, idx) => (
                    <div className="col-6 col-md-3" key={idx}>
                        <div className="stat-card" style={{ borderTopColor: stat.color }}>
                            <i className={`bi ${stat.icon} stat-icon`} style={{ color: stat.color }}></i>
                            <p className="stat-label">{stat.label}</p>
                            <p className="stat-value">{stat.value}</p>
                        </div>
                    </div>
                ))}
            </div>

            <div className="row g-3 mt-2">
                <div className="col-md-6">
                    <a href="/exercises" className="action-card text-decoration-none">
                        <i className="bi bi-collection-fill"></i>
                        <div>
                            <h5 className="mb-1">Exercise Library</h5>
                            <p className="mb-0 text-secondary">Browse and add exercises</p>
                        </div>
                        <i className="bi bi-arrow-right ms-auto"></i>
                    </a>
                </div>
                <div className="col-md-6">
                    <a href="/calendar" className="action-card text-decoration-none">
                        <i className="bi bi-calendar-check-fill"></i>
                        <div>
                            <h5 className="mb-1">Workout Calendar</h5>
                            <p className="mb-0 text-secondary">Plan your week & track progress</p>
                        </div>
                        <i className="bi bi-arrow-right ms-auto"></i>
                    </a>
                </div>
            </div>

            <style>{`
                .dashboard-wrapper {
                    padding: 1rem 0.5rem;
                }
                .welcome-icon {
                    width: 56px;
                    height: 56px;
                    background: linear-gradient(135deg, #FF6B35, #FF3D00);
                    border-radius: 14px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-size: 1.6rem;
                    color: white;
                    flex-shrink: 0;
                }
                .stat-card {
                    background: #1E1E24;
                    border-top: 4px solid;
                    border-radius: 12px;
                    padding: 1.2rem 1rem;
                    height: 100%;
                    transition: transform 0.15s ease;
                }
                .stat-card:hover {
                    transform: translateY(-3px);
                }
                .stat-icon {
                    font-size: 1.6rem;
                }
                .stat-label {
                    color: #9C9CA8;
                    font-size: 0.8rem;
                    text-transform: uppercase;
                    letter-spacing: 1px;
                    margin: 0.5rem 0 0.2rem;
                }
                .stat-value {
                    color: #FFFFFF;
                    font-size: 1.3rem;
                    font-weight: 700;
                    margin: 0;
                }
                .action-card {
                    background: #1E1E24;
                    border-radius: 12px;
                    padding: 1.3rem;
                    display: flex;
                    align-items: center;
                    gap: 1rem;
                    color: white;
                    border: 1px solid #2C2C34;
                    transition: border-color 0.15s ease;
                }
                .action-card:hover {
                    border-color: #FF6B35;
                    color: white;
                }
                .action-card i:first-child {
                    font-size: 1.8rem;
                    color: #FF6B35;
                }
            `}</style>
        </div>
    );
};

export default Dashboard;