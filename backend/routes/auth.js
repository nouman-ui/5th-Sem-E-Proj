const express = require('express');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { protect } = require('../middleware/authMiddleware');
const router = express.Router();
const multer = require("multer");
const path = require("path");
const fs = require("fs");

// Generate JWT
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '30d' });
};


// Multer setup
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    const dir = "./uploads";
    if (!fs.existsSync(dir)) fs.mkdirSync(dir);
    cb(null, dir);
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});
const upload = multer({ storage });

// Update Profile with image
router.put("/profile", protect, upload.single("image"), async (req, res) => {
  try {
    const user = await User.findById(req.user._id)
    if (!user) return res.status(404).json({ message: "User not found" })

    user.profile = user.profile || {}

    // Update normal fields
    const { name, age, gender, height, weight, fitnessGoal } = req.body
    if (name) user.profile.name = name
    if (age) user.profile.age = age
    if (gender) user.profile.gender = gender
    if (height) user.profile.height = height
    if (weight) user.profile.weight = weight
    if (fitnessGoal) user.profile.fitnessGoal = fitnessGoal

    // Update image
    if (req.file) {
      // Delete old image if exists
      if (user.profile.image) {
        const oldPath = path.join(__dirname, "..", "uploads", user.profile.image)
        if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath)
      }
      user.profile.image = req.file.filename
    }

    await user.save()
    res.json(user)
  } catch (error) {
    console.error("Profile update error:", error)
    res.status(500).json({ message: error.message })
  }
})

// Register user
router.post('/register', async (req, res) => {
  try {
    const { username, email, password, profile } = req.body;

    const userExists = await User.findOne({ 
      $or: [{ email }, { username }] 
    });

    if (userExists) {
      return res.status(400).json({ 
        message: 'User already exists with this email or username' 
      });
    }

    const user = await User.create({
      username,
      email,
      password,
      profile
    });

    if (user) {
      res.status(201).json({
        _id: user._id,
        username: user.username,
        email: user.email,
        profile: user.profile,
        token: generateToken(user._id)
      });
    }
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Login user
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (user && (await user.comparePassword(password))) {
      res.json({
        _id: user._id,
        username: user.username,
        email: user.email,
        profile: user.profile,
        token: generateToken(user._id)
      });
    } else {
      res.status(401).json({ message: 'Invalid email or password' });
    }
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});



// Update user profile
router.put('/profile', protect, async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.user._id,
      { $set: { profile: req.body } },
      { new: true }
    ).select('-password');

    res.json(user);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;