const mongoose = require("mongoose");

const progressSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  date: {
    type: Date,
    default: Date.now
  },
  weight: {
    type: Number,
    required: true
  },
  bodyFat: {
    type: Number,
    default: 0
  },
  chest: {
    type: Number,
    default: 0
  },
  waist: {
    type: Number,
    default: 0
  },
  hips: {
    type: Number,
    default: 0
  },
  arms: {
    type: Number,
    default: 0
  },
  thighs: {
    type: Number,
    default: 0
  },
  performance: {
    runTime: { type: Number, default: 0 }, // e.g. in minutes
    benchPress: { type: Number, default: 0 }, // kg
    squat: { type: Number, default: 0 },
    deadlift: { type: Number, default: 0 }
  },
  notes: {
    type: String,
    default: ""
  }
}, { timestamps: true });

module.exports = mongoose.model("Progress", progressSchema);
