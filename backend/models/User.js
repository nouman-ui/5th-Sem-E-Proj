const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    minlength: 3,
    maxlength: 30
  },
  email: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    lowercase: true
  },
  password: {
    type: String,
    required: true,
    minlength: 6
  },
  profile: {
    name: {
      type: String,
      trim: true
    },
    profilePicture: {
      type: String,
      default: ''
    },
    age: {
      type: Number,
      min: 10,
      max: 100
    },
    gender: {
      type: String,
      enum: ['male', 'female', 'other']
    },
    height: Number,
    weight: Number,
    fitnessGoal: {
      type: String,
      enum: ['weight loss', 'muscle gain', 'maintenance', 'endurance']
    }
  }
}, {
  timestamps: true
});

// Password hashing middleware
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

// Password comparison method
userSchema.methods.comparePassword = async function(candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

module.exports = mongoose.model('User', userSchema);