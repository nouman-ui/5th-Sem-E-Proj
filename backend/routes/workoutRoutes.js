const express = require("express");
const router = express.Router();
const { protect } = require("../middleware/authMiddleware");
const {
  createWorkout,
  getWorkouts,
  getWorkoutById,
  updateWorkout,
  deleteWorkout,
  getWorkoutProgress,
} = require("../controllers/workoutController");

// 🚨 Static routes first to avoid :id conflicts
router.get("/progress", protect, getWorkoutProgress);

// Workouts CRUD
router.post("/", protect, createWorkout);
router.get("/", protect, getWorkouts);
router.get("/:id", protect, getWorkoutById); // dynamic route must come after static
router.put("/:id", protect, updateWorkout);
router.delete("/:id", protect, deleteWorkout);

module.exports = router;
