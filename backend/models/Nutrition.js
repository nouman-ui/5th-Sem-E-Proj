const mongoose = require("mongoose");

const nutritionSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  foodName: { type: String, required: true },
  calories: { type: Number, default: 0 },
  protein: { type: Number, default: 0 },
  carbs: { type: Number, default: 0 },
  fat: { type: Number, default: 0 },
  servingUnit: { type: String, default: "100g" },
  mealType: {
    type: String,
    enum: ["Breakfast", "Lunch", "Dinner", "Snack"],
    default: "Breakfast",
  },
  date: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Nutrition", nutritionSchema);
