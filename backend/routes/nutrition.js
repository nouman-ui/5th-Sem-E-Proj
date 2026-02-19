const express = require("express");
const fetch = (...args) =>
  import("node-fetch").then(({ default: fetch }) => fetch(...args));
const router = express.Router();
const { protect } = require("../middleware/authMiddleware");
const Nutrition = require("../models/Nutrition");

// Search food using OpenFoodFacts API
router.get("/search", async (req, res) => {
  const { query } = req.query;
  if (!query) return res.status(400).json({ message: "Query is required" });

  try {
    const response = await fetch(
      `https://world.openfoodfacts.org/cgi/search.pl?search_terms=${encodeURIComponent(
        query
      )}&search_simple=1&action=process&json=1`
    );
    const data = await response.json();
    if (!data.products || data.products.length === 0) {
      return res.status(404).json({ message: "No food found" });
    }

    const foods = data.products.slice(0, 10).map((item) => ({
      foodName: item.product_name || "Unknown food",
      calories: item.nutriments["energy-kcal_100g"] || 0,
      protein: item.nutriments.proteins_100g || 0,
      carbs: item.nutriments.carbohydrates_100g || 0,
      fat: item.nutriments.fat_100g || 0,
      servingUnit: "100g",
      date: new Date(),
    }));

    res.json(foods);
  } catch (error) {
    console.error("OpenFoodFacts API error:", error);
    res.status(500).json({ message: "Failed to fetch food data" });
  }
});

// Save a meal
router.post("/save", protect, async (req, res) => {
  try {
    const { foodName, calories, protein, carbs, fat, mealType } = req.body;
    const newMeal = new Nutrition({
      user: req.user._id,
      foodName,
      calories,
      protein,
      carbs,
      fat,
      mealType,
      date: new Date(),
    });

    await newMeal.save();
    res.json(newMeal);
  } catch (err) {
    console.error("Save meal error:", err);
    res.status(500).json({ message: "Failed to save meal" });
  }
});

// Get all meals
router.get("/my-meals", protect, async (req, res) => {
  try {
    const meals = await Nutrition.find({ user: req.user._id }).sort({ date: -1 });
    res.json(meals);
  } catch (err) {
    console.error("Get meals error:", err);
    res.status(500).json({ message: "Failed to fetch meals" });
  }
});

// Delete a meal
router.delete("/delete/:id", protect, async (req, res) => {
  try {
    const meal = await Nutrition.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!meal) return res.status(404).json({ message: "Meal not found" });
    res.json({ message: "Meal deleted successfully" });
  } catch (err) {
    console.error("Delete meal error:", err);
    res.status(500).json({ message: "Failed to delete meal" });
  }
});

// Nutrition Progress for charts
router.get("/progress", protect, async (req, res) => {
  try {
    const meals = await Nutrition.find({ user: req.user._id }).sort({ date: 1 });

    // Group by date
    const summary = {};
    meals.forEach((meal) => {
      const dateKey = meal.date.toISOString().split("T")[0];
      if (!summary[dateKey]) summary[dateKey] = { calories: 0, protein: 0, carbs: 0, fat: 0 };
      summary[dateKey].calories += meal.calories || 0;
      summary[dateKey].protein += meal.protein || 0;
      summary[dateKey].carbs += meal.carbs || 0;
      summary[dateKey].fat += meal.fat || 0;
    });

    const chartData = Object.keys(summary).map((date) => ({ date, ...summary[date] }));
    res.json(chartData);
  } catch (err) {
    console.error("Nutrition progress error:", err);
    res.status(500).json({ message: "Failed to fetch nutrition progress" });
  }
});

module.exports = router;
