const mongoose = require('mongoose');

const WorkoutSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    date: {
        type: String, // Format: YYYY-MM-DD (Calendar integration ke liye best hai)
        required: true
    },
    isRestDay: {
        type: Boolean,
        default: false
    },
    exercises: [
        {
            exerciseId: {
                type: mongoose.Schema.Types.ObjectId,
                ref: 'Exercise',
                required: true
            },
            sets: { type: Number, default: 3 },
            reps: { type: Number, default: 12 },
            completed: {
                type: Boolean,
                default: false // Workout progress tracking ke liye
            }
        }
    ]
}, { timestamps: true });

// Ek user ek date par ek hi plan bana sake, isliye unique index lagayein
WorkoutSchema.index({ userId: 1, date: 1 }, { unique: true });

module.exports = mongoose.model('Workout', WorkoutSchema);