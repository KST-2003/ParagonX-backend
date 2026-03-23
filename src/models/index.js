const mongoose = require('mongoose');

// ─── Subscription Model ───────────────────────────────────────────────────────
const subscriptionSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  plan: {
    type: String,
    enum: ['monthly', 'annual', 'lifetime'],
    required: true
  },
  status: {
    type: String,
    enum: ['active', 'cancelled', 'expired', 'pending'],
    default: 'pending'
  },
  priceUSD: Number,
  priceTHB: Number,
  discountPercent: Number,
  startDate: { type: Date, default: Date.now },
  endDate: Date,
  stripeSubscriptionId: String,
  stripeCustomerId: String,
  paymentMethod: {
    type: String,
    enum: ['stripe', 'manual', 'promo'],
    default: 'stripe'
  },
  autoRenew: { type: Boolean, default: true }
}, { timestamps: true });

// ─── Category Model ───────────────────────────────────────────────────────────
const categorySchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  slug: {
    type: String,
    unique: true,
    lowercase: true
  },
  description: String,
  coverImage: String,
  color: String,
  isPremium: { type: Boolean, default: false },
  isNewCategory: { type: Boolean, default: false },
  contentCount: { type: Number, default: 0 },
  order: { type: Number, default: 0 }
}, { timestamps: true });

categorySchema.pre('save', function(next) {
  if (!this.slug) {
    this.slug = this.name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
  }
  next();
});

// ─── WipeSession Model ────────────────────────────────────────────────────────
const wipeSessionSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  contentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Content',
    required: true
  },
  photoIndex: {
    type: Number,
    default: 0
  },
  wipeCount: {
    type: Number,
    default: 0
  },
  revealedPercentage: {
    type: Number,
    default: 0
  },
  date: {
    type: Date,
    default: Date.now
  }
}, { timestamps: true });

wipeSessionSchema.index({ user: 1, date: 1 });

module.exports = {
  Subscription: mongoose.model('Subscription', subscriptionSchema),
  Category: mongoose.model('Category', categorySchema),
  WipeSession: mongoose.model('WipeSession', wipeSessionSchema)
};
