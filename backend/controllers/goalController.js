const Goal = require("../models/Goal");
const Notification = require("../models/Notification");

// ✅ Create a new goal
const createGoal = async (req, res) => {
  try {
    const { title, description, targetDate } = req.body;
    if (!title) return res.status(400).json({ message: "Goal title is required" });

    const goal = await Goal.create({
      user: req.user._id,
      title,
      description,
      targetDate,
    });

    // Add notification
    await Notification.create({
      user: req.user._id,
      message: `New goal created: ${title}`,
    });

    res.status(201).json(goal);
  } catch (err) {
    console.error("Error creating goal:", err);
    res.status(500).json({ message: "Failed to create goal" });
  }
};

// 📋 Get all goals for logged-in user
const getGoals = async (req, res) => {
  try {
    const goals = await Goal.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(goals);
  } catch (err) {
    console.error("Error fetching goals:", err);
    res.status(500).json({ message: "Failed to fetch goals" });
  }
};

// ❌ Delete a goal
const deleteGoal = async (req, res) => {
  try {
    const goal = await Goal.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (!goal) return res.status(404).json({ message: "Goal not found" });

    // Add notification
    await Notification.create({
      user: req.user._id,
      message: `Goal deleted: ${goal.title}`,
    });

    res.json({ message: "Goal deleted successfully" });
  } catch (err) {
    console.error("Error deleting goal:", err);
    res.status(500).json({ message: "Failed to delete goal" });
  }
};

// ✏️ Mark goal as completed
const completeGoal = async (req, res) => {
  try {
    const goal = await Goal.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      { completed: true },
      { new: true }
    );
    if (!goal) return res.status(404).json({ message: "Goal not found" });

    // Add notification
    await Notification.create({
      user: req.user._id,
      message: `Goal completed: ${goal.title}`,
    });

    res.json(goal);
  } catch (err) {
    console.error("Error completing goal:", err);
    res.status(500).json({ message: "Failed to complete goal" });
  }
};

module.exports = { createGoal, getGoals, deleteGoal, completeGoal };
