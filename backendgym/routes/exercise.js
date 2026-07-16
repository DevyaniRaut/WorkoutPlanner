const express = require('express');
const router = express.Router();
const Exercise = require('../models/Exercise');

// 🏋️‍♂️ 1. ADD NEW EXERCISE (Admin Feature)
// Route: POST /api/exercises
router.post('/', async (req, res) => {
    try {
        const { name, category, sets, reps, duration, difficulty } = req.body;

        const newExercise = new Exercise({
            name,
            category,
            sets,
            reps,
            duration,
            difficulty
        });

        const savedExercise = await newExercise.save();
        res.status(201).json(savedExercise);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 📋 2. GET ALL EXERCISES
// Route: GET /api/exercises
router.get('/', async (req, res) => {
    try {
        const exercises = await Exercise.find();
        res.json(exercises);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 🔍 3. GET EXERCISES BY CATEGORY
// Route: GET /api/exercises/category/:categoryName
router.get('/category/:categoryName', async (req, res) => {
    try {
        const categoryName = req.params.categoryName;
        const exercises = await Exercise.find({ category: categoryName });
        res.json(exercises);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;