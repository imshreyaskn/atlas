const pool = require('../config/database');

const findByUserId = async (userId) => {
    const result = await pool.query(
        `SELECT w.*, 
      json_agg(json_build_object(
        'id', we.id,
        'exercise_id', we.exercise_id,
        'exercise_name', e.name,
        'category', e.category,
        'set_number', we.set_number,
        'reps', we.reps,
        'weight', we.weight
      )) as exercises
    FROM workouts w
    LEFT JOIN workout_exercises we ON w.id = we.workout_id
    LEFT JOIN exercises e ON we.exercise_id = e.id
    WHERE w.user_id = $1
    GROUP BY w.id
    ORDER BY w.date DESC`,
        [userId]
    );
    return result.rows;
};

const findById = async (id, userId) => {
    const result = await pool.query(
        'SELECT * FROM workouts WHERE id = $1 AND user_id = $2',
        [id, userId]
    );
    return result.rows[0];
};

const create = async (userId, date, notes) => {
    const result = await pool.query(
        'INSERT INTO workouts (user_id, date, notes) VALUES ($1, $2, $3) RETURNING *',
        [userId, date, notes]
    );
    return result.rows[0];
};

const addExercise = async (workoutId, exerciseId, setNumber, reps, weight) => {
    const result = await pool.query(
        'INSERT INTO workout_exercises (workout_id, exercise_id, set_number, reps, weight) VALUES ($1, $2, $3, $4, $5) RETURNING *',
        [workoutId, exerciseId, setNumber, reps, weight]
    );
    return result.rows[0];
};

const deleteWorkout = async (id, userId) => {
    const result = await pool.query(
        'DELETE FROM workouts WHERE id = $1 AND user_id = $2 RETURNING *',
        [id, userId]
    );
    return result.rows[0];
};

const getAllExercises = async () => {
    const result = await pool.query('SELECT * FROM exercises ORDER BY category, name');
    return result.rows;
};

const getMuscleStats = async (userId) => {
    const result = await pool.query(
        `SELECT e.category, COUNT(*) as total_sets, SUM(we.reps) as total_reps
    FROM workout_exercises we
    JOIN workouts w ON we.workout_id = w.id
    JOIN exercises e ON we.exercise_id = e.id
    WHERE w.user_id = $1 AND w.date >= NOW() - INTERVAL '30 days'
    GROUP BY e.category`,
        [userId]
    );
    return result.rows;
};

module.exports = { findByUserId, findById, create, addExercise, deleteWorkout, getAllExercises, getMuscleStats };
