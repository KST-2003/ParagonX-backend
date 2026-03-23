const express = require('express');
const { protect } = require('../middleware/auth.middleware');
const { WipeSession } = require('../models/index');
const User = require('../models/User');

const router = express.Router();
const FREE_DAILY_WIPES = 3;

router.get('/status', protect, async (req, res) => {
  try {
    const user = req.user;
    const isPremium = user.isPremiumActive();
    if (isPremium) return res.json({ isPremium: true, remainingWipes: -1, maxWipes: -1, usedToday: 0 });

    const now = new Date();
    const lastReset = new Date(user.dailyWipesReset);
    let usedToday = user.dailyWipesCount || 0;
    if (now.toDateString() !== lastReset.toDateString()) {
      usedToday = 0;
      await User.findByIdAndUpdate(user._id, { dailyWipesCount: 0, dailyWipesReset: now });
    }
    res.json({ isPremium: false, remainingWipes: Math.max(0, FREE_DAILY_WIPES - usedToday), maxWipes: FREE_DAILY_WIPES, usedToday });
  } catch (error) { res.status(500).json({ message: 'Server error' }); }
});

router.post('/use', protect, async (req, res) => {
  try {
    const user = req.user;
    const { contentId, photoIndex = 0 } = req.body;
    const isPremium = user.isPremiumActive();

    if (isPremium) {
      await WipeSession.findOneAndUpdate({ user: user._id, contentId, photoIndex, date: { $gte: startOfDay() } }, { $inc: { wipeCount: 1 } }, { upsert: true, new: true });
      return res.json({ success: true, isPremium: true, remainingWipes: -1 });
    }

    const now = new Date();
    const lastReset = new Date(user.dailyWipesReset);
    let usedToday = user.dailyWipesCount || 0;
    if (now.toDateString() !== lastReset.toDateString()) usedToday = 0;

    if (usedToday >= FREE_DAILY_WIPES) {
      return res.status(403).json({ message: `You can erase a part of a Premium picture only ${FREE_DAILY_WIPES} times per day`, code: 'WIPE_LIMIT_REACHED', remainingWipes: 0, upgradeRequired: true });
    }

    usedToday += 1;
    await User.findByIdAndUpdate(user._id, { dailyWipesCount: usedToday, dailyWipesReset: now, $inc: { totalWipesUsed: 1 } });
    await WipeSession.findOneAndUpdate({ user: user._id, contentId, photoIndex, date: { $gte: startOfDay() } }, { $inc: { wipeCount: 1 } }, { upsert: true, new: true });

    res.json({ success: true, isPremium: false, remainingWipes: FREE_DAILY_WIPES - usedToday, usedToday });
  } catch (error) { console.error(error); res.status(500).json({ message: 'Server error' }); }
});

function startOfDay() { const d = new Date(); d.setHours(0,0,0,0); return d; }
module.exports = router;
