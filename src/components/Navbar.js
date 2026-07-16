import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="navbar navbar-expand-lg px-4 py-3" style={{ background: '#15151A', borderBottom: '1px solid #2C2C34' }}>
            <Link className="navbar-brand d-flex align-items-center gap-2 fw-bold" to="/" style={{ color: '#FF6B35', fontSize: '1.3rem' }}>
                <i className="bi bi-lightning-charge-fill"></i>
                IRON<span style={{ color: 'white' }}>LOG</span>
            </Link>

            <div className="ms-auto d-flex align-items-center gap-4">
                {user ? (
                    <>
                        <Link className="nav-link-custom" to="/">
                            <i className="bi bi-speedometer2 me-1"></i> Dashboard
                        </Link>
                        <Link className="nav-link-custom" to="/exercises">
                            <i className="bi bi-collection-fill me-1"></i> Exercises
                        </Link>
                        <Link className="nav-link-custom" to="/calendar">
                            <i className="bi bi-calendar-check-fill me-1"></i> Calendar
                        </Link>
                        <span className="text-white-50 d-none d-md-inline">Hi, {user.name}</span>
                        <button className="btn btn-sm logout-btn" onClick={handleLogout}>
                            <i className="bi bi-box-arrow-right me-1"></i> Logout
                        </button>
                    </>
                ) : (
                    <>
                        <Link className="nav-link-custom" to="/login">Login</Link>
                        <Link className="btn btn-sm" to="/signup" style={{ background: '#FF6B35', color: 'white' }}>Sign Up</Link>
                    </>
                )}
            </div>

            <style>{`
                .nav-link-custom {
                    color: #C4C4CC;
                    text-decoration: none;
                    font-size: 0.9rem;
                    font-weight: 500;
                    transition: color 0.15s ease;
                }
                .nav-link-custom:hover {
                    color: #FF6B35;
                }
                .logout-btn {
                    background: transparent;
                    border: 1px solid #3D3D45;
                    color: #C4C4CC;
                }
                .logout-btn:hover {
                    border-color: #FF6B35;
                    color: #FF6B35;
                }
            `}</style>
        </nav>
    );
};

export default Navbar;