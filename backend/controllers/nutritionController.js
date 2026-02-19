// backend/controllers/nutritionController.js
const axios = require('axios');
const Nutrition = require('../models/Nutrition');

const NUTRITIONIX_URL = 'https://trackapi.nutritionix.com/v2/natural/nutrients';

// Small local fallback DB if API keys missing (basic)
const LOCAL_DB = {
  'apple': { calories: 52, protein: 0.3, carbs: 14, fat: 0.2, serving_unit: 'medium' },
  'banana': { calories: 96, protein: 1.3, carbs: 27, fat: 0.3, serving_unit: 'medium' },
  'rice (1 cup cooked)': { calories: 206, protein: 4.3, carbs: 45, fat: 0.4, serving_unit: 'cup' },
  'chicken breast (100g)': { calories: 165, protein: 31, carbs: 0, fat: 3.6, serving_unit: '100 g' }
};

exports.searchFood = async (req, res) => {
  try {
    const { query } = req.body;
    if (!query) return res.status(400).json({ message: 'Query required' });

    const appId = process.env.NUTRITIONIX_APP_ID;
    const appKey = process.env.NUTRITIONIX_APP_KEY;

    if (appId && appKey) {
      // Use Nutritionix
      const response = await axios.post(NUTRITIONIX_URL, { query }, {
        headers: {
          'x-app-id': appId,
          'x-app-key': appKey,
          'Content-Type': 'application/json'
        }
      });
      // Map to simplified structure
      const foods = (response.data.foods || []).map(f => ({
        name: f.food_name,
        serving_qty: f.serving_qty,
        serving_unit: f.serving_unit,
        calories: f.nf_calories || 0,
        protein: f.nf_protein || 0,
        carbs: f.nf_total_carbohydrate || 0,
        fat: f.nf_total_fat || 0
      }));
      return res.json(foods);
    }

    // No keys → fallback simple parse: try to find a keyword in LOCAL_DB
    const q = query.toLowerCase();
    const results = [];
    for (const key of Object.keys(LOCAL_DB)) {
      if (q.includes(key.split(' ')[0]) || q.includes(key)) {
        const entry = LOCAL_DB[key];
        results.push({
          name: key,
          serving_qty: 1,
          serving_unit: entry.serving_unit || '',
          calories: entry.calories,
          protein: entry.protein,
          carbs: entry.carbs,
          fat: entry.fat
        });
      }
    }
    // If nothing matched, return the first few LOCAL_DB items as suggestions
    if (results.length === 0) {
      for (const key of Object.keys(LOCAL_DB)) {
        results.push({
          name: key,
          serving_qty: 1,
          serving_unit: LOCAL_DB[key].serving_unit || '',
          calories: LOCAL_DB[key].calories,
          protein: LOCAL_DB[key].protein,
          carbs: LOCAL_DB[key].carbs,
          fat: LOCAL_DB[key].fat
        });
      }
    }
    return res.json(results);
  } catch (error) {
    console.error('Nutrition search error:', error?.response?.data || error.message || error);
    res.status(500).json({ message: 'Failed to fetch nutrition info' });
  }
};

// Add meal (save)
exports.addMeal = async (req, res) => {
  try {
    const { mealType = 'Snack', foodItems = [] } = req.body;
    if (!Array.isArray(foodItems) || foodItems.length === 0) {
      return res.status(400).json({ message: 'Add at least one food item' });
    }
    const totalCalories = foodItems.reduce((s, f) => s + (Number(f.calories) || 0), 0);

    const meal = await Nutrition.create({
      user: req.user._id,
      mealType,
      foodItems,
      totalCalories
    });
    res.status(201).json(meal);
  } catch (error) {
    console.error('Add meal error:', error);
    res.status(500).json({ message: 'Failed to save meal' });
  }
};

exports.getMeals = async (req, res) => {
  try {
    const meals = await Nutrition.find({ user: req.user._id }).sort({ date: -1 });
    res.json(meals);
  } catch (error) {
    console.error('Get meals error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.deleteMeal = async (req, res) => {
  try {
    const meal = await Nutrition.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (!meal) return res.status(404).json({ message: 'Meal not found' });
    res.json({ message: 'Meal deleted' });
  } catch (error) {
    console.error('Delete meal error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Simple analytics endpoint: calories per day (last 30 days)
exports.getNutritionChart = async (req, res) => {
  try {
    const { days = 30 } = req.query;
    const since = new Date();
    since.setDate(since.getDate() - Number(days));

    const meals = await Nutrition.find({
      user: req.user._id,
      date: { $gte: since }
    }).sort({ date: 1 });

    // aggregate total calories by date (YYYY-MM-DD)
    const map = {};
    meals.forEach(m => {
      const d = m.date.toISOString().split('T')[0];
      map[d] = (map[d] || 0) + (m.totalCalories || 0);
    });
    const chart = Object.keys(map).sort().map(date => ({ date, calories: map[date] }));
    res.json(chart);
  } catch (error) {
    console.error('Nutrition chart error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};
