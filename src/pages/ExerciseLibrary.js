import { useState, useEffect } from 'react';
import api from '../api/api';

const CATEGORIES = ['Chest', 'Back', 'Legs', 'Shoulders', 'Arms', 'Cardio'];
const DIFFICULTIES = ['Beginner', 'Intermediate', 'Advanced'];

const CATEGORY_ICONS = {
    Chest: 'bi-shield-fill',
    Back: 'bi-arrow-left-right',
    Legs: 'bi-bicycle',
    Shoulders: 'bi-triangle-fill',
    Arms: 'bi-lightning-fill',
    Cardio: 'bi-heart-pulse-fill',
};

const DIFFICULTY_COLOR = {
    Beginner: '#00C2A8',
    Intermediate: '#FFB020',
    Advanced: '#FF4D4D',
};

const ExerciseLibrary = () => {
    const [exercises, setExercises] = useState([]);
    const [activeCategory, setActiveCategory] = useState('All');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [showForm, setShowForm] = useState(false);
    const [submitting, setSubmitting] = useState(false);

    const [formData, setFormData] = useState({
        name: '',
        category: 'Chest',
        sets: 3,
        reps: 12,
        duration: '',
        difficulty: 'Beginner',
    });

    const fetchExercises = async (category) => {
        setLoading(true);
        setError('');
        try {
            const url = category && category !== 'All'
                ? `/exercises/category/${category}`
                : '/exercises';
            const res = await api.get(url);
            setExercises(res.data);
        } catch (err) {
            setError('Could not load exercises. Check if backend is running.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchExercises(activeCategory);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [activeCategory]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        setError('');
        try {
            await api.post('/exercises', formData);
            setFormData({ name: '', category: 'Chest', sets: 3, reps: 12, duration: '', difficulty: 'Beginner' });
            setShowForm(false);
            fetchExercises(activeCategory);
        } catch (err) {
            setError(err.response?.data?.error || 'Could not add exercise.');
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="exlib-wrapper">
            <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-4">
                <div>
                    <p className="eyebrow mb-0">Exercise Library</p>
                    <h1 className="fw-bold mb-0">Build Your Arsenal</h1>
                </div>
                <button className="btn add-btn" onClick={() => setShowForm(!showForm)}>
                    <i className={`bi ${showForm ? 'bi-x-lg' : 'bi-plus-lg'} me-2`}></i>
                    {showForm ? 'Cancel' : 'Add Exercise'}
                </button>
            </div>

            {error && <div className="alert alert-danger">{error}</div>}

            {showForm && (
                <form onSubmit={handleSubmit} className="add-form mb-4">
                    <div className="row g-3">
                        <div className="col-md-4">
                            <label className="form-label">Exercise Name</label>
                            <input
                                type="text"
                                name="name"
                                className="form-control dark-input"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="e.g. Barbell Bench Press"
                                required
                            />
                        </div>
                        <div className="col-md-2">
                            <label className="form-label">Category</label>
                            <select name="category" className="form-select dark-input" value={formData.category} onChange={handleChange}>
                                {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                            </select>
                        </div>
                        <div className="col-md-1 col-6">
                            <label className="form-label">Sets</label>
                            <input type="number" name="sets" className="form-control dark-input" value={formData.sets} onChange={handleChange} min="1" />
                        </div>
                        <div className="col-md-1 col-6">
                            <label className="form-label">Reps</label>
                            <input type="number" name="reps" className="form-control dark-input" value={formData.reps} onChange={handleChange} min="1" />
                        </div>
                        <div className="col-md-2">
                            <label className="form-label">Duration</label>
                            <input type="text" name="duration" className="form-control dark-input" value={formData.duration} onChange={handleChange} placeholder="e.g. 30 mins" />
                        </div>
                        <div className="col-md-2">
                            <label className="form-label">Difficulty</label>
                            <select name="difficulty" className="form-select dark-input" value={formData.difficulty} onChange={handleChange}>
                                {DIFFICULTIES.map((d) => <option key={d} value={d}>{d}</option>)}
                            </select>
                        </div>
                    </div>
                    <button className="btn add-btn mt-3" disabled={submitting}>
                        {submitting ? 'Adding...' : 'Save Exercise'}
                    </button>
                </form>
            )}

            <div className="d-flex gap-2 flex-wrap mb-4">
                {['All', ...CATEGORIES].map((cat) => (
                    <button
                        key={cat}
                        className={`filter-chip ${activeCategory === cat ? 'active' : ''}`}
                        onClick={() => setActiveCategory(cat)}
                    >
                        {cat !== 'All' && <i className={`bi ${CATEGORY_ICONS[cat]} me-1`}></i>}
                        {cat}
                    </button>
                ))}
            </div>

            {loading ? (
                <p className="text-secondary">Loading exercises...</p>
            ) : exercises.length === 0 ? (
                <div className="empty-state">
                    <i className="bi bi-inboxes"></i>
                    <p className="mb-0 mt-2">No exercises found. Add one to get started.</p>
                </div>
            ) : (
                <div className="row g-3">
                    {exercises.map((ex) => (
                        <div className="col-sm-6 col-md-4 col-lg-3" key={ex._id}>
                            <div className="ex-card">
                                <div className="d-flex justify-content-between align-items-start">
                                    <i className={`bi ${CATEGORY_ICONS[ex.category] || 'bi-lightning-fill'} category-icon`}></i>
                                    <span className="diff-badge" style={{ color: DIFFICULTY_COLOR[ex.difficulty], borderColor: DIFFICULTY_COLOR[ex.difficulty] }}>
                                        {ex.difficulty}
                                    </span>
                                </div>
                                <h5 className="mt-2 mb-1">{ex.name}</h5>
                                <p className="text-secondary small mb-2">{ex.category}</p>
                                <div className="d-flex gap-3 ex-meta">
                                    <span><i className="bi bi-repeat"></i> {ex.sets} sets</span>
                                    <span><i className="bi bi-arrow-repeat"></i> {ex.reps} reps</span>
                                </div>
                                {ex.duration && (
                                    <div className="ex-meta mt-1">
                                        <span><i className="bi bi-stopwatch"></i> {ex.duration}</span>
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            )}

            <style>{`
                .exlib-wrapper { padding: 1rem 0.5rem; }
                .eyebrow {
                    color: #FF6B35;
                    text-transform: uppercase;
                    letter-spacing: 2px;
                    font-size: 0.85rem;
                    font-weight: 700;
                }
                .add-btn {
                    background: linear-gradient(135deg, #FF6B35, #FF3D00);
                    color: white;
                    border: none;
                    font-weight: 600;
                    padding: 0.5rem 1.2rem;
                    border-radius: 8px;
                }
                .add-btn:hover { color: white; opacity: 0.9; }
                .add-form {
                    background: #1E1E24;
                    border: 1px solid #2C2C34;
                    border-radius: 12px;
                    padding: 1.5rem;
                }
                .dark-input {
                    background: #121216;
                    border: 1px solid #2C2C34;
                    color: #E8E8ED;
                }
                .dark-input:focus {
                    background: #121216;
                    color: #E8E8ED;
                    border-color: #FF6B35;
                    box-shadow: 0 0 0 0.2rem rgba(255,107,53,0.15);
                }
                .filter-chip {
                    background: #1E1E24;
                    border: 1px solid #2C2C34;
                    color: #C4C4CC;
                    padding: 0.4rem 1rem;
                    border-radius: 20px;
                    font-size: 0.85rem;
                    font-weight: 500;
                    transition: all 0.15s ease;
                }
                .filter-chip:hover { border-color: #FF6B35; color: #FF6B35; }
                .filter-chip.active {
                    background: #FF6B35;
                    border-color: #FF6B35;
                    color: white;
                }
                .ex-card {
                    background: #1E1E24;
                    border: 1px solid #2C2C34;
                    border-radius: 12px;
                    padding: 1.1rem;
                    height: 100%;
                    transition: transform 0.15s ease, border-color 0.15s ease;
                }
                .ex-card:hover {
                    transform: translateY(-3px);
                    border-color: #FF6B35;
                }
                .category-icon {
                    font-size: 1.4rem;
                    color: #FF6B35;
                }
                .diff-badge {
                    font-size: 0.7rem;
                    font-weight: 700;
                    border: 1px solid;
                    border-radius: 20px;
                    padding: 0.15rem 0.6rem;
                    text-transform: uppercase;
                }
                .ex-meta {
                    font-size: 0.85rem;
                    color: #9C9CA8;
                }
                .ex-meta i { color: #FF6B35; margin-right: 4px; }
                .empty-state {
                    text-align: center;
                    padding: 3rem 1rem;
                    color: #9C9CA8;
                    background: #1E1E24;
                    border-radius: 12px;
                    border: 1px dashed #2C2C34;
                }
                .empty-state i { font-size: 2rem; color: #FF6B35; }
            `}</style>
        </div>
    );
};
export default ExerciseLibrary;