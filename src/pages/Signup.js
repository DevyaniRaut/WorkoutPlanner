import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Signup = () => {
    const [formData, setFormData] = useState({
        name: '', email: '', password: '', age: '',
        height: '', weight: '', gender: '', goal: 'Fitness Maintenance'
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const { signup } = useAuth();
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            await signup(formData);
            navigate('/');
        } catch (err) {
            setError(err.response?.data?.message || 'Signup failed. Try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="row justify-content-center">
            <div className="col-md-6">
                <h2 className="mb-4">Create Account</h2>
                {error && <div className="alert alert-danger">{error}</div>}
                <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                        <label className="form-label">Name</label>
                        <input type="text" name="name" className="form-control" value={formData.name} onChange={handleChange} required />
                    </div>
                    <div className="mb-3">
                        <label className="form-label">Email</label>
                        <input type="email" name="email" className="form-control" value={formData.email} onChange={handleChange} required />
                    </div>
                    <div className="mb-3">
                        <label className="form-label">Password</label>
                        <input type="password" name="password" className="form-control" value={formData.password} onChange={handleChange} required />
                    </div>
                    <div className="row">
                        <div className="col mb-3">
                            <label className="form-label">Age</label>
                            <input type="number" name="age" className="form-control" value={formData.age} onChange={handleChange} />
                        </div>
                        <div className="col mb-3">
                            <label className="form-label">Height (cm)</label>
                            <input type="number" name="height" className="form-control" value={formData.height} onChange={handleChange} />
                        </div>
                        <div className="col mb-3">
                            <label className="form-label">Weight (kg)</label>
                            <input type="number" name="weight" className="form-control" value={formData.weight} onChange={handleChange} />
                        </div>
                    </div>
                    <div className="mb-3">
                        <label className="form-label">Gender</label>
                        <select name="gender" className="form-select" value={formData.gender} onChange={handleChange}>
                            <option value="">Select</option>
                            <option value="Male">Male</option>
                            <option value="Female">Female</option>
                            <option value="Other">Other</option>
                        </select>
                    </div>
                    <div className="mb-3">
                        <label className="form-label">Goal</label>
                        <select name="goal" className="form-select" value={formData.goal} onChange={handleChange}>
                            <option value="Weight Loss">Weight Loss</option>
                            <option value="Weight Gain">Weight Gain</option>
                            <option value="Muscle Building">Muscle Building</option>
                            <option value="Fitness Maintenance">Fitness Maintenance</option>
                        </select>
                    </div>
                    <button className="btn btn-primary w-100" disabled={loading}>
                        {loading ? 'Creating account...' : 'Sign Up'}
                    </button>
                </form>
                <p className="mt-3">Already have an account? <Link to="/login">Login</Link></p>
            </div>
        </div>
    );
};

export default Signup;