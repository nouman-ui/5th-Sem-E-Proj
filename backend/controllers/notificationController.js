const Notification = require("../models/Notification");

// ✅ Get notifications for user
const getNotifications = async (req, res) => {
  try {
    const notifications = await Notification.find({ user: req.user._id })
      .sort({ createdAt: -1 })
      .limit(50); // last 50 notifications
    res.json(notifications);
  } catch (err) {
    console.error("❌ Get notifications error:", err);
    res.status(500).json({ message: "Failed to fetch notifications" });
  }
};

// ✅ Mark notification as read
const markRead = async (req, res) => {
  try {
    const notification = await Notification.findOne({ _id: req.params.id, user: req.user._id });
    if (!notification) return res.status(404).json({ message: "Notification not found" });

    notification.read = true;
    await notification.save();

    res.json(notification);
  } catch (err) {
    console.error("❌ Mark notification read error:", err);
    res.status(500).json({ message: "Failed to update notification" });
  }
};

module.exports = { getNotifications, markRead };
