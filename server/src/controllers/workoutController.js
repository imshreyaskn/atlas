const workoutModel = require('../models/workoutModel');

const getWorkouts = async (req, res) => {
    try {
        const workouts = await workoutModel.findByUserId(req.userId);
        res.json(workouts);
    } catch (err) {
        res.status(500).json({ error: 'Failed to fetch workouts' });
    }
};

const createWorkout = async (req, res) => {
    try {
        const { date, notes, exercises } = req.body;

        if (!date) {
            return res.status(400).json({ error: 'Date is required' });
        }

        const workout = await workoutModel.create(req.userId, date, notes || '');

        if (exercises && exercises.length > 0) {
            for (const ex of exercises) {
                await workoutModel.addExercise(
                    workout.id,
                    ex.exercise_id,
                    ex.set_number,
                    ex.reps,
                    ex.weight || null
                );
            }
        }

        res.status(201).json(workout);
    } catch (err) {
        res.status(500).json({ error: 'Failed to create workout' });
    }
};

const deleteWorkout = async (req, res) => {
    try {
        const { id } = req.params;
        const workout = await workoutModel.deleteWorkout(id, req.userId);

        if (!workout) {
            return res.status(404).json({ error: 'Workout not found' });
        }

        res.json({ message: 'Workout deleted' });
    } catch (err) {
        res.status(500).json({ error: 'Failed to delete workout' });
    }
};

const getExercises = async (req, res) => {
    try {
        const exercises = await workoutModel.getAllExercises();
        res.json(exercises);
    } catch (err) {
        res.status(500).json({ error: 'Failed to fetch exercises' });
    }
};

const getMuscleStats = async (req, res) => {
    try {
        const stats = await workoutModel.getMuscleStats(req.userId);
        res.json(stats);
    } catch (err) {
        res.status(500).json({ error: 'Failed to fetch stats' });
    }
};

module.exports = { getWorkouts, createWorkout, deleteWorkout, getExercises, getMuscleStats };
