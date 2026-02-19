const express = require("express");
const {
  createProgress,
  getProgressLogs,
  getProgressById,
  updateProgress,
  deleteProgress
} = require("../controllers/progressController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

// ✅ Create new progress log
router.post("/", protect, createProgress);

// 📋 Get all progress logs
router.get("/", protect, getProgressLogs);

// 🔍 Get single progress entry
router.get("/:id", protect, getProgressById);

// ✏️ Update progress entry
router.put("/:id", protect, updateProgress);

// ❌ Delete progress entry
router.delete("/:id", protect, deleteProgress);




module.exports = router;
