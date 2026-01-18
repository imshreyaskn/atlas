const express = require('express');
const router = express.Router();
const workoutController = require('../controllers/workoutController');
const { authenticate } = require('../middleware/authMiddleware');

router.use(authenticate);

router.get('/', workoutController.getWorkouts);
router.post('/', workoutController.createWorkout);
router.delete('/:id', workoutController.deleteWorkout);
router.get('/exercises', workoutController.getExercises);
router.get('/stats', workoutController.getMuscleStats);

module.exports = router;
