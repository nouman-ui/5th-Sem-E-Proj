const Progress = require("../models/Progress");

// ✅ Create Progress Entry
const createProgress = async (req, res) => {
  try {
    const { weight, bodyFat, chest, waist, hips, arms, thighs, performance, notes, date } = req.body;

    const progress = await Progress.create({
      user: req.user._id,
      weight,
      bodyFat,
      chest,
      waist,
      hips,
      arms,
      thighs,
      performance,
      notes,
      date
    });

    res.status(201).json(progress);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// 📋 Get All Progress Logs
const getProgressLogs = async (req, res) => {
  try {
    const logs = await Progress.find({ user: req.user._id }).sort({ date: -1 });
    res.json(logs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 🔍 Get Single Progress Entry
const getProgressById = async (req, res) => {
  try {
    const log = await Progress.findOne({ _id: req.params.id, user: req.user._id });

    if (!log) {
      return res.status(404).json({ message: "Progress entry not found" });
    }

    res.json(log);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✏️ Update Progress
const updateProgress = async (req, res) => {
  try {
    const updated = await Progress.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      { $set: req.body },
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({ message: "Progress entry not found" });
    }

    res.json(updated);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// ❌ Delete Progress Entry
const deleteProgress = async (req, res) => {
  try {
    const deleted = await Progress.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id
    });

    if (!deleted) {
      return res.status(404).json({ message: "Progress entry not found" });
    }

    res.json({ message: "Progress entry deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createProgress,
  getProgressLogs,
  getProgressById,
  updateProgress,
  deleteProgress
};
