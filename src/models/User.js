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
    lowercase: true,
    trim: true
  },
  password: {
    type: String,
    required: true,
    minlength: 6,
    select: false
  },
  displayName: {
    type: String,
    trim: true,
    maxlength: 50
  },
  avatar: {
    type: String,
    default: null
  },
  bio: {
    type: String,
    maxlength: 500
  },
  role: {
    type: String,
    enum: ['user', 'creator', 'admin'],
    default: 'user'
  },
  isPremium: {
    type: Boolean,
    default: false
  },
  premiumExpiresAt: {
    type: Date,
    default: null
  },
  totalWipesUsed: {
    type: Number,
    default: 0
  },
  dailyWipesReset: {
    type: Date,
    default: Date.now
  },
  dailyWipesCount: {
    type: Number,
    default: 0
  },
  likedContent: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Content'
  }],
  savedContent: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Content'
  }],
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

// Hash password before save
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

// Compare password
userSchema.methods.comparePassword = async function(candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

// Check if premium is active
userSchema.methods.isPremiumActive = function() {
  if (!this.isPremium) return false;
  if (!this.premiumExpiresAt) return true; // Lifetime
  return new Date() < this.premiumExpiresAt;
};

// Get remaining wipes for free user
userSchema.methods.getRemainingWipes = function() {
  if (this.isPremiumActive()) return Infinity;
  
  // Reset daily wipes if new day
  const now = new Date();
  const lastReset = new Date(this.dailyWipesReset);
  if (now.toDateString() !== lastReset.toDateString()) {
    this.dailyWipesCount = 0;
    this.dailyWipesReset = now;
  }
  
  const FREE_DAILY_WIPES = 2;
  return Math.max(0, FREE_DAILY_WIPES - this.dailyWipesCount);
};

module.exports = mongoose.model('User', userSchema);
