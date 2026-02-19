const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require("path");

// Routes import
const authRoutes = require('./routes/auth');
const workoutRoutes = require('./routes/workoutRoutes');
const nutritionRoutes = require('./routes/nutrition');
const progressRoutes = require('./routes/progress');
const goalRoutes = require("./routes/goals");
const notificationRoutes = require("./routes/notifications");
dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
// server.js
app.use('/uploads', express.static(path.join(__dirname, 'uploads')))

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/workouts', workoutRoutes);
app.use('/api/nutrition', nutritionRoutes);
app.use('/api/progress', progressRoutes);
app.use("/api/goals", goalRoutes);
app.use("/api/notifications", notificationRoutes);

// Basic route
app.get('/', (req, res) => {
  res.json({ message: 'Fitness Tracker API is running!' });
});


// MongoDB Connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/fitness_tracker')
  .then(() => console.log('MongoDB Connected Successfully'))
  .catch(err => console.log('MongoDB Connection Error:', err));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});