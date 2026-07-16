const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const mongoose = require('mongoose');

// Load environment variables
dotenv.config();

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Database Connection
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('MongoDB Connected Successfully...'))
    .catch((err) => console.error('Database Connection Failed:', err.message));

//Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/exercises', require('./routes/exercise'));
app.use('/api/workouts', require('./routes/workout'));
app.use('/api/featurese', require('./routes/userFeatures'));
    
// Basic Test Route
app.get('/', (req, res) => {
    res.send('Workout Planner API is running smoothly!');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server started on port ${PORT}`));