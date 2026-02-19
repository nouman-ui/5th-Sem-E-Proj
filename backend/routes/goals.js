const express = require("express");
const router = express.Router();
const { protect } = require("../middleware/authMiddleware");
const { createGoal, getGoals, deleteGoal, completeGoal } = require("../controllers/goalController");

// Create a goal
router.post("/", protect, createGoal);

// Get all user goals
router.get("/", protect, getGoals);

// Delete a goal
router.delete("/:id", protect, deleteGoal);

// Mark goal as completed
router.put("/complete/:id", protect, completeGoal);

module.exports = router;
