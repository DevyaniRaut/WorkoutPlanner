const express = require('express');
const router = express.Router();
const User = require('../models/User');

// 💧 1. UPDATE WATER INTAKE (Increment or set glasses/ml)
// Route: PUT /api/features/water
router.put('/water', async (req, res) => {
    try {
        const { userId, waterAmount } = req.body; // waterAmount can be +1 (glass) or total value

        const user = await User.findById(userId);
        if (!user) return res.status(404).json({ message: "User not found" });

        // Daily tracker ke liye hum directly value add ya update kar sakte hain
        user.waterIntake = waterAmount;
        await user.save();

        res.json({ message: "Water intake updated successfully", waterIntake: user.waterIntake });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 😴 2. UPDATE SLEEP HOURS
// Route: PUT /api/features/sleep
router.put('/sleep', async (req, res) => {
    try {
        const { userId, hours } = req.body;

        const user = await User.findById(userId);
        if (!user) return res.status(404).json({ message: "User not found" });

        user.sleepHours = hours;
        await user.save();

        res.json({ message: "Sleep hours updated successfully", sleepHours: user.sleepHours });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 🍎 3. GET DIET/FOOD SUGGESTIONS BASED ON GOAL
// Route: GET /api/features/diet/:userId
router.get('/diet/:userId', async (req, res) => {
    try {
        const user = await User.findById(req.params.userId);
        if (!user) return res.status(404).json({ message: "User not found" });

        let suggestions = {};

        // User ke selected goal ke basis par customized diet structure respond karenge
        switch (user.goal) {
            case 'Weight Loss':
                suggestions = {
                    dietType: "Low Carb, High Protein & Fiber",
                    breakfast: "Oats porridge with almonds, Green tea",
                    lunch: "Grilled chicken/Tofu salad with mixed greens, Dal & brown rice",
                    snacks: "Sprouted moong chat or Makhana (Foxnuts)",
                    dinner: "Baked fish or Paneer tikka with stir-fried vegetables",
                    tip: "Avoid sugary drinks and maintain a calorie deficit."
                };
                break;
            case 'Weight Gain':
                suggestions = {
                    dietType: "High Calorie, High Protein & Carbs",
                    breakfast: "Banana peanut butter shake, 3 whole eggs or Stuffed Paratha",
                    lunch: "Rice, Ghee, Thick Dal, Chicken curry or Paneer bhurji, Potato salad",
                    snacks: "Handful of mixed nuts (Cashews, Raisins) with Milk",
                    dinner: "Mutton/Fish or Rajma Chawal with avocado/salad",
                    tip: "Eat at a calorie surplus and have frequent small meals."
                };
                break;
            case 'Muscle Building':
                suggestions = {
                    dietType: "High Protein, Moderate Carbs & Clean Fats",
                    breakfast: "Egg white omelet with whole wheat toast, or Whey protein shake with oats",
                    lunch: "Chicken breast or Soya chunks with Quinoa and Broccoli",
                    snacks: "Boiled black chana chat or Greek yogurt",
                    dinner: "Lean meat or Grilled Paneer with sweet potato and asparagus",
                    tip: "Consume 1.5g to 2g of protein per kg of your body weight."
                };
                break;
            default: // Fitness Maintenance
                suggestions = {
                    dietType: "Balanced Macro Diet",
                    breakfast: "Idli/Dosa with sambar, or Whole grain cereal with fruits",
                    lunch: "Standard Indian meal: 2 Chapatis, Dal, Sabzi, and Curd",
                    snacks: "Any seasonal fruit or Roasted chana",
                    dinner: "Light dinner: Khichdi or Chicken soup with sorted veggies",
                    tip: "Stay hydrated and focus on whole foods instead of processed items."
                };
        }

        res.json({ goal: user.goal, suggestions });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;