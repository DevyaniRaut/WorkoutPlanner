import { useState, useEffect } from 'react';
import api from '../api/api';
import { useAuth } from '../context/AuthContext';

const toDateStr = (d) => d.toISOString().split('T')[0];

const WorkoutCalendar = () => {
    const { user } = useAuth();
    const [selectedDate, setSelectedDate] = useState(toDateStr(new Date()));
    const [workout, setWorkout] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const [showPicker, setShowPicker] = useState(false);
    const [allExercises, setAllExercises] = useState([]);
    const [selectedIds, setSelectedIds] = useState([]);
    const [saving, setSaving] = useState(false);

    const fetchWorkout = async (date) => {
        setLoading(true);
        setError('');
        try {
            const res = await api.get(`/workouts/${user.id}/${date}`);
            setWorkout(res.data);
        } catch (err) {
            if (err.response?.status === 404) {
                setWorkout(null);
            } else {
                setError('Could not load workout plan.');
            }
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchWorkout(selectedDate);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [selectedDate]);

    const openExercisePicker = async () => {
        try {
            const res = await api.get('/exercises');
            setAllExercises(res.data);
            setSelectedIds(workout?.exercises?.map((e) => e.exerciseId?._id || e.exerciseId) || []);
            setShowPicker(true);
        } catch (err) {
            setError('Could not load exercise list.');
        }
    };

    const toggleSelect = (id) => {
        setSelectedIds((prev) =>
            prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
        );
    };

    const savePlan = async (isRestDay = false) => {
        setSaving(true);
        setError('');
        try {
            const exercisesPayload = isRestDay ? [] : selectedIds.map((id) => {
                const ex = allExercises.find((e) => e._id === id);
                return { exerciseId: id, sets: ex?.sets || 3, reps: ex?.reps || 12, completed: false };
            });

            const res = await api.post('/workouts', {
                userId: user.id,
                date: selectedDate,
                isRestDay,
                exercises: exercisesPayload,
            });
            setWorkout(res.data);
            setShowPicker(false);
        } catch (err) {
            setError(err.response?.data?.error || 'Could not save plan.');
        } finally {
            setSaving(false);
        }
    };

    const toggleCompleted = async (exerciseEntryId, currentStatus) => {
        try {
            const res = await api.put('/workouts/track', {
                userId: user.id,
                date: selectedDate,
                exerciseId: exerciseEntryId,
                completed: !currentStatus,
            });
            setWorkout(res.data.workout);
        } catch (err) {
            setError('Could not update progress.');
        }
    };

    const completedCount = workout?.exercises?.filter((e) => e.completed).length || 0;
    const totalCount = workout?.exercises?.length || 0;

    return (
        <div className="cal-wrapper">
            <p className="eyebrow mb-0">Workout Calendar</p>
            <h1 className="fw-bold mb-4">Plan Your Session</h1>

            <div className="date-bar mb-4">
                <i className="bi bi-calendar3 me-2"></i>
                <input
                    type="date"
                    className="date-input"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                />
            </div>

            {error && <div className="alert alert-danger">{error}</div>}

            {loading ? (
                <p className="text-secondary">Loading...</p>
            ) : workout?.isRestDay ? (
                <div className="rest-banner">
                    <i className="bi bi-moon-stars-fill"></i>
                    <div>
                        <h5 className="mb-0">Rest Day</h5>
                        <p className="mb-0 text-secondary">Recovery is part of the program. Come back stronger.</p>
                    </div>
                </div>
            ) : workout && workout.exercises?.length > 0 ? (
                <>
                    <div className="progress-bar-wrap mb-3">
                        <div className="d-flex justify-content-between mb-1">
                            <span className="text-secondary small">Progress</span>
                            <span className="text-secondary small">{completedCount}/{totalCount} completed</span>
                        </div>
                        <div className="progress-track">
                            <div className="progress-fill" style={{ width: `${totalCount ? (completedCount / totalCount) * 100 : 0}%` }}></div>
                        </div>
                    </div>

                    <div className="row g-3 mb-3">
                        {workout.exercises.map((entry) => (
                            <div className="col-md-6" key={entry._id}>
                                <div className={`workout-item ${entry.completed ? 'done' : ''}`}>
                                    <button className="check-btn" onClick={() => toggleCompleted(entry._id, entry.completed)}>
                                        <i className={`bi ${entry.completed ? 'bi-check-circle-fill' : 'bi-circle'}`}></i>
                                    </button>
                                    <div className="flex-grow-1">
                                        <h6 className="mb-0">{entry.exerciseId?.name || 'Exercise'}</h6>
                                        <span className="text-secondary small">{entry.sets} sets x {entry.reps} reps</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <button className="btn edit-btn" onClick={openExercisePicker}>
                        <i className="bi bi-pencil-fill me-2"></i>Edit Plan
                    </button>
                </>
            ) : (
                <div className="empty-state">
                    <i className="bi bi-calendar-x"></i>
                    <p className="mb-3 mt-2">No workout planned for this day.</p>
                    <div className="d-flex gap-2 justify-content-center">
                        <button className="btn add-btn" onClick={openExercisePicker}>
                            <i className="bi bi-plus-lg me-2"></i>Add Exercises
                        </button>
                        <button className="btn rest-btn" onClick={() => savePlan(true)} disabled={saving}>
                            <i className="bi bi-moon-fill me-2"></i>Mark as Rest Day
                        </button>
                    </div>
                </div>
            )}

            {showPicker && (
                <div className="modal-backdrop-custom" onClick={() => setShowPicker(false)}>
                    <div className="picker-modal" onClick={(e) => e.stopPropagation()}>
                        <div className="d-flex justify-content-between align-items-center mb-3">
                            <h5 className="mb-0">Select Exercises</h5>
                            <button className="btn-close-custom" onClick={() => setShowPicker(false)}>
                                <i className="bi bi-x-lg"></i>
                            </button>
                        </div>

                        <div className="picker-list">
                            {allExercises.map((ex) => (
                                <div
                                    key={ex._id}
                                    className={`picker-item ${selectedIds.includes(ex._id) ? 'selected' : ''}`}
                                    onClick={() => toggleSelect(ex._id)}
                                >
                                    <i className={`bi ${selectedIds.includes(ex._id) ? 'bi-check-square-fill' : 'bi-square'} me-2`}></i>
                                    <span className="flex-grow-1">{ex.name}</span>
                                    <span className="text-secondary small">{ex.category}</span>
                                </div>
                            ))}
                            {allExercises.length === 0 && (
                                <p className="text-secondary">No exercises yet. Add some in Exercise Library first.</p>
                            )}
                        </div>

                        <button className="btn add-btn w-100 mt-3" onClick={() => savePlan(false)} disabled={saving}>
                            {saving ? 'Saving...' : `Save Plan (${selectedIds.length} selected)`}
                        </button>
                    </div>
                </div>
            )}

            <style>{`
                .cal-wrapper { padding: 1rem 0.5rem; }
                .eyebrow {
                    color: #FF6B35;
                    text-transform: uppercase;
                    letter-spacing: 2px;
                    font-size: 0.85rem;
                    font-weight: 700;
                }
                .date-bar {
                    display: inline-flex;
                    align-items: center;
                    background: #1E1E24;
                    border: 1px solid #2C2C34;
                    border-radius: 10px;
                    padding: 0.6rem 1rem;
                    color: #FF6B35;
                }
                .date-input {
                    background: transparent;
                    border: none;
                    color: #E8E8ED;
                    font-weight: 600;
                    outline: none;
                }
                .empty-state {
                    text-align: center;
                    padding: 3rem 1rem;
                    color: #9C9CA8;
                    background: #1E1E24;
                    border-radius: 12px;
                    border: 1px dashed #2C2C34;
                }
                .empty-state i { font-size: 2rem; color: #FF6B35; }
                .rest-banner {
                    display: flex;
                    align-items: center;
                    gap: 1rem;
                    background: linear-gradient(135deg, #2A1E45, #1E1E24);
                    border: 1px solid #A66DD4;
                    border-radius: 12px;
                    padding: 1.5rem;
                    color: white;
                }
                .rest-banner i { font-size: 1.8rem; color: #A66DD4; }
                .add-btn {
                    background: linear-gradient(135deg, #FF6B35, #FF3D00);
                    color: white;
                    border: none;
                    font-weight: 600;
                    border-radius: 8px;
                }
                .add-btn:hover { color: white; opacity: 0.9; }
                .rest-btn {
                    background: transparent;
                    border: 1px solid #A66DD4;
                    color: #A66DD4;
                    font-weight: 600;
                    border-radius: 8px;
                }
                .rest-btn:hover { background: #A66DD4; color: white; }
                .edit-btn {
                    background: transparent;
                    border: 1px solid #2C2C34;
                    color: #C4C4CC;
                    font-weight: 600;
                    border-radius: 8px;
                }
                .edit-btn:hover { border-color: #FF6B35; color: #FF6B35; }
                .workout-item {
                    display: flex;
                    align-items: center;
                    gap: 0.8rem;
                    background: #1E1E24;
                    border: 1px solid #2C2C34;
                    border-radius: 10px;
                    padding: 0.9rem 1rem;
                }
                .workout-item.done {
                    border-color: #00C2A8;
                    opacity: 0.7;
                }
                .workout-item.done h6 {
                    text-decoration: line-through;
                }
                .check-btn {
                    background: none;
                    border: none;
                    font-size: 1.4rem;
                    color: #FF6B35;
                    padding: 0;
                }
                .workout-item.done .check-btn { color: #00C2A8; }
                .progress-track {
                    height: 8px;
                    background: #1E1E24;
                    border-radius: 10px;
                    overflow: hidden;
                }
                .progress-fill {
                    height: 100%;
                    background: linear-gradient(90deg, #FF6B35, #00C2A8);
                    transition: width 0.3s ease;
                }
                .modal-backdrop-custom {
                    position: fixed;
                    top: 0; left: 0; right: 0; bottom: 0;
                    background: rgba(0,0,0,0.6);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    z-index: 1050;
                    padding: 1rem;
                }
                .picker-modal {
                    background: #1E1E24;
                    border: 1px solid #2C2C34;
                    border-radius: 14px;
                    padding: 1.5rem;
                    width: 100%;
                    max-width: 480px;
                    max-height: 80vh;
                    overflow-y: auto;
                    color: #E8E8ED;
                }
                .btn-close-custom {
                    background: none;
                    border: none;
                    color: #9C9CA8;
                }
                .picker-list {
                    max-height: 45vh;
                    overflow-y: auto;
                }
                .picker-item {
                    display: flex;
                    align-items: center;
                    padding: 0.7rem 0.5rem;
                    border-radius: 8px;
                    cursor: pointer;
                    color: #C4C4CC;
                }
                .picker-item:hover { background: #2A2A32; }
                .picker-item.selected {
                    background: rgba(255,107,53,0.1);
                    color: white;
                }
                .picker-item i { color: #FF6B35; }
            `}</style>
        </div>
    );
};

export default WorkoutCalendar;