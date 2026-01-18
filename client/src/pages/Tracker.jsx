import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const API_URL = 'http://localhost:3000/api';

export default function Tracker() {
    const { user, token, logout } = useAuth();
    const navigate = useNavigate();
    const [workouts, setWorkouts] = useState([]);
    const [exercises, setExercises] = useState([]);
    const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
    const [notes, setNotes] = useState('');
    const [sets, setSets] = useState([{ exercise_id: '', set_number: 1, reps: '', weight: '' }]);

    useEffect(() => {
        if (!token) {
            navigate('/login');
            return;
        }

        fetch(`${API_URL}/workouts`, {
            headers: { Authorization: `Bearer ${token}` }
        })
            .then(res => res.json())
            .then(setWorkouts)
            .catch(console.error);

        fetch(`${API_URL}/workouts/exercises`, {
            headers: { Authorization: `Bearer ${token}` }
        })
            .then(res => res.json())
            .then(setExercises)
            .catch(console.error);
    }, [token]);

    const addSet = () => {
        setSets([...sets, { exercise_id: '', set_number: sets.length + 1, reps: '', weight: '' }]);
    };

    const updateSet = (index, field, value) => {
        const updated = [...sets];
        updated[index][field] = value;
        setSets(updated);
    };

    const removeSet = (index) => {
        setSets(sets.filter((_, i) => i !== index));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const validSets = sets.filter(s => s.exercise_id && s.reps);
        if (validSets.length === 0) return;

        try {
            await fetch(`${API_URL}/workouts`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify({
                    date,
                    notes,
                    exercises: validSets.map((s, i) => ({
                        exercise_id: parseInt(s.exercise_id),
                        set_number: i + 1,
                        reps: parseInt(s.reps),
                        weight: s.weight ? parseFloat(s.weight) : null
                    }))
                })
            });

            const res = await fetch(`${API_URL}/workouts`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setWorkouts(await res.json());
            setNotes('');
            setSets([{ exercise_id: '', set_number: 1, reps: '', weight: '' }]);
        } catch (err) {
            console.error(err);
        }
    };

    const deleteWorkout = async (id) => {
        await fetch(`${API_URL}/workouts/${id}`, {
            method: 'DELETE',
            headers: { Authorization: `Bearer ${token}` }
        });
        setWorkouts(workouts.filter(w => w.id !== id));
    };

    const formatDate = (dateStr) => {
        return new Date(dateStr).toLocaleDateString('en-US', {
            weekday: 'long',
            month: 'short',
            day: 'numeric'
        });
    };

    if (!user) return null;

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
                <div className="tracker-header">
                    <h1 className="tracker-title">Log Workout</h1>
                </div>

                <form onSubmit={handleSubmit} className="workout-form">
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: 16, marginBottom: 24 }}>
                        <div className="form-group" style={{ margin: 0 }}>
                            <label className="form-label">Date</label>
                            <input
                                type="date"
                                className="input"
                                value={date}
                                onChange={(e) => setDate(e.target.value)}
                            />
                        </div>
                        <div className="form-group" style={{ margin: 0 }}>
                            <label className="form-label">Notes</label>
                            <input
                                type="text"
                                className="input"
                                placeholder="How did it feel?"
                                value={notes}
                                onChange={(e) => setNotes(e.target.value)}
                            />
                        </div>
                    </div>

                    <div style={{ marginBottom: 16 }}>
                        <label className="form-label">Exercises</label>
                    </div>

                    {sets.map((set, index) => (
                        <div key={index} className="exercise-row">
                            <select
                                className="select"
                                value={set.exercise_id}
                                onChange={(e) => updateSet(index, 'exercise_id', e.target.value)}
                            >
                                <option value="">Select exercise</option>
                                {exercises.map(ex => (
                                    <option key={ex.id} value={ex.id}>{ex.name}</option>
                                ))}
                            </select>
                            <input
                                type="number"
                                className="input"
                                placeholder="Reps"
                                value={set.reps}
                                onChange={(e) => updateSet(index, 'reps', e.target.value)}
                            />
                            <input
                                type="number"
                                step="0.5"
                                className="input"
                                placeholder="Weight"
                                value={set.weight}
                                onChange={(e) => updateSet(index, 'weight', e.target.value)}
                            />
                            <button type="button" className="delete-btn" onClick={() => removeSet(index)}>
                                Remove
                            </button>
                        </div>
                    ))}

                    <div style={{ display: 'flex', gap: 12, marginTop: 20 }}>
                        <button type="button" className="btn btn-secondary" onClick={addSet}>
                            Add Set
                        </button>
                        <button type="submit" className="btn btn-primary">
                            Save Workout
                        </button>
                    </div>
                </form>

                <div className="workout-history">
                    <h2 style={{ fontSize: 24, fontWeight: 600, marginBottom: 24 }}>History</h2>

                    {workouts.length === 0 ? (
                        <div className="empty-state">
                            No workouts logged yet. Start tracking!
                        </div>
                    ) : (
                        workouts.map(workout => (
                            <div key={workout.id} className="workout-card">
                                <div className="workout-card-header">
                                    <div>
                                        <div className="workout-date">{formatDate(workout.date)}</div>
                                        {workout.notes && <div className="workout-notes">{workout.notes}</div>}
                                    </div>
                                    <button className="delete-btn" onClick={() => deleteWorkout(workout.id)}>
                                        Delete
                                    </button>
                                </div>
                                <div className="exercise-list">
                                    {workout.exercises && workout.exercises[0]?.exercise_name &&
                                        workout.exercises.map((ex, i) => (
                                            <div key={i} className="exercise-item">
                                                <span className="exercise-name">{ex.exercise_name}</span>
                                                <span className="exercise-details">
                                                    {ex.reps} reps {ex.weight ? `@ ${ex.weight}kg` : ''}
                                                </span>
                                            </div>
                                        ))
                                    }
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
}
