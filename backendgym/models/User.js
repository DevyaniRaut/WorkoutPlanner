const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const UserSchema = new mongoose.Schema({
    name: { 
        type: String, 
        required: true 
    },
    email: { 
        type: String, 
        required: true, 
        unique: true 
    },
    password: { 
        type: String, 
        required: true 
    },
    age: { 
        type: Number 
    },
    height: { 
        type: Number // to be stored in cm (e.g., 175)
    }, 
    weight: { 
        type: Number // to be stored in kg (e.g., 70)
    }, 
    gender: { 
        type: String, 
        enum: ['Male', 'Female', 'Other'] 
    },
    bmi: { 
        type: Number 
    },
    goal: { 
        type: String, 
        enum: ['Weight Loss', 'Weight Gain', 'Muscle Building', 'Fitness Maintenance'],
        default: 'Fitness Maintenance'
    },
    waterIntake: { 
        type: Number, 
        default: 0 // Will track daily glasses or ml
    }, 
    sleepHours: { 
        type: Number, 
        default: 0 
    }
}, { timestamps: true }); // Isse 'createdAt' aur 'updatedAt' fields auto-create ho jayenge

// 🔥 Password hashing aur Auto BMI Calculation before saving
UserSchema.pre('save', async function () {
    // 1. Agar password modify nahi hua hai toh aage badho
    if (!this.isModified('password')) return;
    
    // 2. Password encrypt karein
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    
    // 3. BMI Auto-Calculate karein: Weight (kg) / Height (m)^2
    if (this.height && this.weight) {
        const heightInMeters = this.height / 100;
        this.bmi = (this.weight / (heightInMeters * heightInMeters)).toFixed(2);
    }
});

module.exports = mongoose.model('User', UserSchema);