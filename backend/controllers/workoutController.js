const Workout = require("../models/Workout");

// ✅ Create a new workout
const createWorkout = async (req, res) => {
  try {
    const { workoutName, category, exercises = [], notes } = req.body;

    if (!workoutName) {
      return res.status(400).json({ message: "Workout name is required" });
    }

    // Ensure valid category (fallback)
    const validCategories = ["strength", "cardio", "flexibility", "mobility"];
    const normalizedCategory = category?.toLowerCase();
    const finalCategory = validCategories.includes(normalizedCategory)
      ? normalizedCategory
      : "strength";

    // Ensure exercises are valid
    const validExercises = exercises.map((ex) => ({
      exerciseName: ex.exerciseName || "Unnamed Exercise",
      sets: ex.sets || 3,
      reps: ex.reps || 10,
      weight: ex.weight || 0,
      duration: ex.duration || 0,
      distance: ex.distance || 0,
    }));

    const workout = await Workout.create({
      user: req.user._id,
      workoutName,
      category: finalCategory,
      exercises: validExercises,
      notes,
    });

    res.status(201).json(workout);
  } catch (error) {
    console.error("❌ Error creating workout:", error.message);
    res.status(400).json({ message: error.message });
  }
};

// 📋 Get all workouts for the logged-in user
const getWorkouts = async (req, res) => {
  try {
    const workouts = await Workout.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(workouts);
  } catch (error) {
    console.error("❌ Error fetching workouts:", error.message);
    res.status(500).json({ message: "Server error while fetching workouts" });
  }
};

// 🔍 Get a specific workout by ID
const getWorkoutById = async (req, res) => {
  try {
    const workout = await Workout.findOne({ _id: req.params.id, user: req.user._id });

    if (!workout) {
      return res.status(404).json({ message: "Workout not found" });
    }

    res.json(workout);
  } catch (error) {
    console.error("❌ Error fetching workout:", error.message);
    res.status(500).json({ message: "Server error" });
  }
};

// ✏️ Update a workout
const updateWorkout = async (req, res) => {
  try {
    const { category, exercises } = req.body;

    const validCategories = ["strength", "cardio", "flexibility", "mobility"];
    if (category && !validCategories.includes(category.toLowerCase())) {
      return res.status(400).json({ message: "Invalid category" });
    }

    const updatedExercises = exercises?.map((ex) => ({
      exerciseName: ex.exerciseName || "Unnamed Exercise",
      sets: ex.sets || 3,
      reps: ex.reps || 10,
      weight: ex.weight || 0,
      duration: ex.duration || 0,
      distance: ex.distance || 0,
    }));

    const workout = await Workout.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      { ...req.body, exercises: updatedExercises },
      { new: true }
    );

    if (!workout) {
      return res.status(404).json({ message: "Workout not found" });
    }

    res.json(workout);
  } catch (error) {
    console.error("❌ Error updating workout:", error.message);
    res.status(400).json({ message: error.message });
  }
};

// ❌ Delete a workout
const deleteWorkout = async (req, res) => {
  try {
    const workout = await Workout.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!workout) {
      return res.status(404).json({ message: "Workout not found" });
    }

    res.json({ message: "Workout deleted successfully" });
  } catch (error) {
    console.error("❌ Error deleting workout:", error.message);
    res.status(500).json({ message: "Server error" });
  }
};

// 📊 Get chart data (for dashboards)
const getWorkoutChartData = async (req, res) => {
  try {
    const workouts = await Workout.find({ user: req.user._id }).sort({ createdAt: 1 });

    const chartData = workouts.map((workout) => ({
      date: workout.createdAt.toISOString().split("T")[0],
      totalWeight: (workout.exercises || []).reduce(
        (sum, ex) => sum + (ex.weight || 0) * (ex.reps || 0) * (ex.sets || 0),
        0
      ),
      totalReps: (workout.exercises || []).reduce(
        (sum, ex) => sum + (ex.reps || 0) * (ex.sets || 0),
        0
      ),
      category: workout.category || "strength",
    }));

    res.json(chartData);
  } catch (error) {
    console.error("❌ Workout chart data error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// 📈 Get workout progress (for Progress page charts)
const getWorkoutProgress = async (req, res) => {
  try {
    const workouts = await Workout.find({ user: req.user._id }).sort({ createdAt: 1 });

    const progressData = workouts.map((workout) => ({
      date: workout.createdAt.toISOString().split("T")[0],
      totalWeight: (workout.exercises || []).reduce(
        (sum, ex) => sum + (ex.weight || 0) * (ex.reps || 0) * (ex.sets || 0),
        0
      ),
      totalReps: (workout.exercises || []).reduce(
        (sum, ex) => sum + (ex.reps || 0) * (ex.sets || 0),
        0
      ),
      category: workout.category || "strength",
    }));

    res.json(progressData);
  } catch (err) {
    console.error("❌ Progress fetch error:", err);
    res.status(500).json({ message: "Failed to fetch progress" });
  }
};

module.exports = {
  createWorkout,
  getWorkouts,
  getWorkoutById,
  updateWorkout,
  deleteWorkout,
  getWorkoutChartData,
  getWorkoutProgress,
};
