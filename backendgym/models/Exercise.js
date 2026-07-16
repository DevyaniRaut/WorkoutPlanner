const mongoose = require('mongoose');

const ExerciseSchema = new mongoose.Schema({
    name: { 
        type: String, 
        required: true 
    },
    category: { 
        type: String, 
        required: true, 
        enum: ['Chest', 'Back', 'Legs', 'Shoulders', 'Arms', 'Cardio'] 
    },
    sets: { 
        type: Number, 
        default: 3 
    },
    reps: { 
        type: Number, 
        default: 12 
    },
    duration: { 
        type: String // Optional: e.g., "30 mins" (mainly for Cardio)
    }, 
    difficulty: { 
        type: String, 
        enum: ['Beginner', 'Intermediate', 'Advanced'], 
        default: 'Beginner' 
    }
}, { timestamps: true });

module.exports = mongoose.model('Exercise', ExerciseSchema);