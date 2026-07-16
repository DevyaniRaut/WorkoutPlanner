const express = require('express');
const router = express.Router();
const Workout = require('../models/Workout');

// 📅 1. CREATE OR UPDATE WORKOUT PLAN (Calendar & Rest Day Planning)
// Route: POST /api/workouts
router.post('/', async (req, res) => {
    try {
        const { userId, date, isRestDay, exercises } = req.body;

        // Agar us date ka plan pehle se hai toh update karein, warna naya banayein
        const workout = await Workout.findOneAndUpdate(
            { userId, date },
            { userId, date, isRestDay, exercises },
            { new: true, upsert: true }
        );

        res.status(200).json(workout);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 📋 2. GET WORKOUT PLAN FOR A SPECIFIC DATE
// Route: GET /api/workouts/:userId/:date
router.get('/:userId/:date', async (req, res) => {
    try {
        const { userId, date } = req.params;
        const workout = await Workout.findOne({ userId, date }).populate('exercises.exerciseId');
        
        if (!workout) {
            return res.status(404).json({ message: "No workout scheduled for this day." });
        }
        res.json(workout);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// ✅ 3. TRACK PROGRESS: TOGGLE EXERCISE COMPLETED STATUS
// Route: PUT /api/workouts/track
router.put('/track', async (req, res) => {
    try {
        const { userId, date, exerciseId, completed } = req.body;

        const workout = await Workout.findOne({ userId, date });
        if (!workout) return res.status(404).json({ message: "Workout plan not found" });

        // Particular exercise ko dhoondh kar uska completed status change karein
        const exercise = workout.exercises.find(ex => ex._id.toString() === exerciseId);
        if (exercise) {
            exercise.completed = completed;
            await workout.save();
            return res.json({ message: "Progress updated successfully", workout });
        }

        res.status(404).json({ message: "Exercise not found in this routine" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;