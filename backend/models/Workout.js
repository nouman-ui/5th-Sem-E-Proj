const mongoose = require("mongoose");

const exerciseSchema = new mongoose.Schema({
  exerciseName: {
    type: String,
    required: [true, "Exercise name is required"],
  },
  sets: {
    type: Number,
    required: true,
    min: 1,
  },
  reps: {
    type: Number,
    required: true,
    min: 1,
  },
  weight: {
    type: Number,
    default: 0,
  },
  duration: {
    type: Number, // For cardio — seconds or minutes
    default: 0,
  },
});

const workoutSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    workoutName: {
      type: String,
      required: [true, "Workout name is required"],
    },
    category: {
      type: String,
      enum: ["strength", "cardio", "flexibility", "mobility"],
      required: [true, "Workout category is required"],
    },
    exercises: [exerciseSchema],
    notes: {
      type: String,
    },
    date: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Workout", workoutSchema);
