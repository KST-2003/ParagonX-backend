const express = require('express');
const { protect } = require('../middleware/auth.middleware');
const { Subscription } = require('../models/index');
const User = require('../models/User');

const router = express.Router();

// Pricing config
const PLANS = {
  monthly: { priceUSD: 9.99, priceTHB: 349, days: 30 },
  annual: { priceUSD: 59.99, priceTHB: 1989, days: 365, discount: 50 },
  annual_sale: { priceUSD: 34.99, priceTHB: 1989, days: 365, discount: 65 },
  lifetime: { priceUSD: 149.99, priceTHB: 4999, days: null }
};

// GET /api/subscriptions/plans
router.get('/plans', (req, res) => {
  res.json({
    plans: [
      {
        id: 'monthly',
        name: 'Monthly',
        priceTHB: 349,
        priceUSD: 9.99,
        period: 'month',
        discount: null,
        isBestValue: false
      },
      {
        id: 'annual',
        name: 'Annual',
        priceTHB: 165.79,
        pricePerYearTHB: 1989,
        priceUSD: 4.99,
        period: 'month',
        discount: 65,
        isLimitedOffer: true,
        isBestValue: true,
        originalPriceTHB: 5988
      }
    ],
    features: [
      { name: 'Free Photos', free: true, premium: true },
      { name: 'Free Videos, Lives, Comics, and Narratives', free: true, premium: true },
      { name: 'Free Interactive Stories', free: true, premium: true },
      { name: 'Remove Watermark and Restrictions', free: false, premium: true },
      { name: 'Download to Your Device', free: false, premium: true },
      { name: 'Preview Next Update', free: false, premium: true },
      { name: 'Unlock Models', free: false, premium: true },
      { name: 'Full Photo Gallery', free: false, premium: true },
      { name: 'Unlimited Wipe-to-Reveal', free: false, premium: true },
      { name: 'Unlock Videos and All Materials', free: false, premium: true },
      { name: 'Access Interactive Stories', free: false, premium: true },
      { name: 'No Ads & Priority Support', free: false, premium: true }
    ]
  });
});

// GET /api/subscriptions/me
router.get('/me', protect, async (req, res) => {
  try {
    const sub = await Subscription.findOne({
      user: req.user._id,
      status: 'active'
    }).sort('-createdAt');

    res.json({
      subscription: sub,
      isPremium: req.user.isPremiumActive(),
      expiresAt: req.user.premiumExpiresAt
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// POST /api/subscriptions/activate - Manual activation (for testing/promo)
router.post('/activate', protect, async (req, res) => {
  try {
    const { plan, promoCode } = req.body;

    // For MVP: simple promo code activation
    if (promoCode !== process.env.PROMO_CODE && process.env.NODE_ENV === 'production') {
      return res.status(400).json({ message: 'Invalid promo code' });
    }

    const planConfig = PLANS[plan] || PLANS.monthly;
    const endDate = planConfig.days
      ? new Date(Date.now() + planConfig.days * 24 * 60 * 60 * 1000)
      : null;

    const subscription = await Subscription.create({
      user: req.user._id,
      plan,
      status: 'active',
      priceTHB: planConfig.priceTHB,
      priceUSD: planConfig.priceUSD,
      discountPercent: planConfig.discount,
      endDate,
      paymentMethod: 'promo'
    });

    await User.findByIdAndUpdate(req.user._id, {
      isPremium: true,
      premiumExpiresAt: endDate
    });

    res.json({
      success: true,
      subscription,
      message: `${plan} plan activated successfully!`
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
